#!/usr/bin/env node
/**
 * Child-session orchestration harness.
 *
 * Objective: keep the manager/child-session protocol machine-readable. Task manifests
 * (.agents/tasks/<id>.json) describe one child session; status reports
 * (.agents/reports/<id>.json) are what a child returns. Both are validated here.
 *
 * Usage:
 *   node scripts/harness/orchestrate.mjs validate-task   <task.json>
 *   node scripts/harness/orchestrate.mjs validate-report <report.json>
 *   node scripts/harness/orchestrate.mjs prompt          <task-id>   # prompt text for create_session
 *   node scripts/harness/orchestrate.mjs status                      # table of tasks and latest reports
 *   node scripts/harness/orchestrate.mjs report-template <task-id>   # skeleton report JSON for a child
 *
 * Outputs: JSON on stdout for validate-* (exit 1 when invalid), plain text for prompt/status.
 * Idempotent: read-only except for nothing; it never writes files.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { resolve, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..', '..')
const agents = join(root, '.agents')
const load = path => JSON.parse(readFileSync(path, 'utf8'))

// Minimal JSON Schema subset validator: type, required, properties, items, enum, minLength, pattern.
function check(schema, value, path = '$', errors = []) {
  const t = Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value
  if (schema.type) {
    const types = [].concat(schema.type)
    const ok = types.some(x => x === t || (x === 'integer' && Number.isInteger(value)) || (x === 'number' && t === 'number'))
    if (!ok) { errors.push(`${path}: expected ${types.join('|')}, got ${t}`); return errors }
  }
  if (schema.enum && !schema.enum.includes(value)) errors.push(`${path}: must be one of ${schema.enum.join(', ')}`)
  if (schema.minLength && typeof value === 'string' && value.length < schema.minLength) errors.push(`${path}: shorter than ${schema.minLength}`)
  if (schema.pattern && typeof value === 'string' && !new RegExp(schema.pattern).test(value)) errors.push(`${path}: does not match ${schema.pattern}`)
  if (schema.minItems && Array.isArray(value) && value.length < schema.minItems) errors.push(`${path}: fewer than ${schema.minItems} items`)
  if (t === 'object') {
    for (const key of schema.required || []) if (!(key in value)) errors.push(`${path}.${key}: required`)
    for (const [key, sub] of Object.entries(schema.properties || {})) if (key in value) check(sub, value[key], `${path}.${key}`, errors)
  }
  if (t === 'array' && schema.items) value.forEach((item, i) => check(schema.items, item, `${path}[${i}]`, errors))
  return errors
}

function validate(kind, file) {
  const schema = load(join(here, 'schemas', `${kind}.schema.json`))
  const errors = check(schema, load(resolve(file)))
  console.log(JSON.stringify({ kind, file, valid: errors.length === 0, errors }, null, 2))
  process.exit(errors.length ? 1 : 0)
}

function taskPath(id) {
  const file = readdirSync(join(agents, 'tasks')).find(f => f === `${id}.json` || f.startsWith(`${id}-`))
  if (!file) throw new Error(`task ${id} not found in .agents/tasks`)
  return join(agents, 'tasks', file)
}

function prompt(id) {
  const task = load(taskPath(id))
  const rel = taskPath(id).slice(root.length + 1)
  console.log(`<child-session-dispatch id="${task.id}" protocol="${task.protocol_version}" issued_at="${task.metadata.created_at}">
You are child session ${task.id} of a manager session (${task.manager.session_id}).
Persona: ${task.persona.name} - ${task.persona.role}.
1. Read .agents/PROTOCOL.md, then your manifest ${rel} in full. The manifest is the contract; this prompt only points to it.
2. Work on branch ${task.branch.work}. Do not push to any other branch.
3. Follow the manifest workflow, constraints and acceptance criteria. Use up to 6 concurrent subagents as the manifest RACI allows.
4. Token budget: ${task.budget.context_tokens} tokens. Near the limit, stop, write a handoff to .agents/handoffs/${task.id}-HANDOFF_NNN.md, set report status "paused".
5. When done, failed, blocked or paused: commit .agents/reports/${task.id}.json (schema scripts/harness/schemas/report.schema.json, validate with
   node scripts/harness/orchestrate.mjs validate-report .agents/reports/${task.id}.json), push, then send that JSON to the manager with send_message
   (session_id ${task.manager.session_id}) wrapped in <child-report id="${task.id}">...</child-report>.
Summary of scope: ${task.objective}
</child-session-dispatch>`)
}

function status() {
  const tasks = existsSync(join(agents, 'tasks')) ? readdirSync(join(agents, 'tasks')).filter(f => f.endsWith('.json')) : []
  const rows = tasks.map(f => {
    const t = load(join(agents, 'tasks', f))
    const rp = join(agents, 'reports', `${t.id}.json`)
    const r = existsSync(rp) ? load(rp) : null
    return [t.id, t.wave, t.model.name + '/' + t.model.effort, t.branch.work, r ? r.status : 'no-report', r ? r.metadata.reported_at : '-']
  })
  console.log(['id', 'wave', 'model', 'branch', 'status', 'reported_at'].join('\t'))
  rows.forEach(r => console.log(r.join('\t')))
}

function reportTemplate(id) {
  const task = load(taskPath(id))
  console.log(JSON.stringify({
    protocol_version: task.protocol_version,
    task_id: task.id,
    status: 'done',
    metadata: { reported_at: new Date().toISOString(), model: '<model id serving this session>', session_id: '<child session id>', branch: task.branch.work, head_commit: '<sha>', tokens_used_estimate: 0 },
    summary: '',
    acceptance: task.acceptance_criteria.map(c => ({ id: c.id, result: 'pass', evidence: '' })),
    outputs: [],
    instructor_files: [],
    subagents: [],
    risks: [],
    pending: [],
    handoff: null,
    needs_user: [],
  }, null, 2))
}

const [cmd, arg] = process.argv.slice(2)
const commands = {
  'validate-task': () => validate('task', arg),
  'validate-report': () => validate('report', arg),
  prompt: () => prompt(arg),
  status,
  'report-template': () => reportTemplate(arg),
}
if (!commands[cmd]) { console.error('commands: ' + Object.keys(commands).join(', ')); process.exit(2) }
commands[cmd]()
