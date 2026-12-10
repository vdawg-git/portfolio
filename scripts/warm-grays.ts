// Run from the repository root: bun scripts/warm-grays.ts 1
// 0 restores the original grays; 1 matches the current warmth; 2 is warmer.
import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

const cssPath = fileURLToPath(new URL("../app/global.css", import.meta.url))
const original = ["#7c6f64", "#928374", "#a89984"]
const warmth = Number(process.argv[2])

if (process.argv.length !== 3 || !Number.isFinite(warmth) || warmth < 0 || warmth > 5) {
	console.error("Usage: bun scripts/warm-grays.ts <warmth 0..5> (1 = current)")
	process.exit(1)
}

const css = readFileSync(cssPath, "utf8")
let updated = css

original.forEach((hex, index) => {
	const match = new RegExp(`(--color-gray${index}: )#[0-9a-fA-F]{6}(;)`, "g")
	const channels = [0, 2, 4].map((offset) => Number.parseInt(hex.slice(offset + 1, offset + 3), 16))
	// Raise red and lower green/blue while preserving a restrained gray palette.
	const shifts = index === 2 ? [11, -6, -12] : [12, -4, -11]
	const color = `#${channels.map((channel, i) => Math.max(0, Math.min(255, Math.round(channel + shifts[i] * warmth))).toString(16).padStart(2, "0")).join("")}`
	let count = 0
	updated = updated.replace(match, (_whole, prefix: string, suffix: string) => {
		count++
		return `${prefix}${color}${suffix}`
	})
	if (count !== 1) {
		console.error(`Expected exactly one --color-gray${index} token; found ${count}. No changes written.`)
		process.exit(1)
	}
	console.log(`gray${index}: ${color}`)
})

if (updated !== css) writeFileSync(cssPath, updated)
