import { Tech } from "app/components/techStack"
import fs from "node:fs"
import path from "node:path"
import { parse as parseYaml } from "yaml"

type Metadata = {
	title: string
	publishedAt: string
	summary: string
	image?: string
	sort?: number
	color?: string
	banner?: string
	pixelate?: boolean
	link?: string
	techs?: readonly Tech[]
}

export type MarkdownData = {
	metadata: Metadata
	slug: string
	content: string
}

function parseFrontmatter(fileContent: string) {
	const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(fileContent)
	if (!match) throw new Error("Missing or malformed MDX frontmatter")

	const metadata = parseYaml(match[1]) as Metadata
	const content = fileContent.slice(match[0].length).trim()
	return { metadata, content }
}

function getMDXFiles(dir: string) {
	return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx")
}

function readMDXFile(filePath: string) {
	const rawContent = fs.readFileSync(filePath, "utf-8")
	return parseFrontmatter(rawContent)
}

export function getMDXData(dir: string): MarkdownData[] {
	return getMDXFiles(dir).map((file) => {
		const { metadata, content } = readMDXFile(path.join(dir, file))
		const slug = path.basename(file, path.extname(file))

		return {
			metadata,
			slug,
			content
		}
	})
}
