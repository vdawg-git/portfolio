import { DrizzleLogo } from "./icons/drizzle"
import { PlaywrightLogo } from "./icons/PlaywrightLogo"
import { PrismaLogo } from "./icons/PrismaLogo"
import { SkillIconsAstro } from "./icons/SkillIconsAstro"
import { SkillIconsBlenderDark } from "./icons/SkillIconsBlender"
import { SkillIconsElectron } from "./icons/SkillIconsElectron"
import SkillIconsFigmaDark from "./icons/SkillIconsFigmaDark"
import SkillIconsLinuxDark from "./icons/SkillIconsLinuxDark"
import { SkillIconsNextjsDark } from "./icons/SkillIconsNextDark"
import { SkillIconsNodejsDark } from "./icons/SkillIconsNodejs"
import SkillIconsPhotoshop from "./icons/SkillIconsPhotoshop"
import { SkillIconsReactDark } from "./icons/SkillIconsReactDark"
import SkillIconsReactivexDark from "./icons/SkillIconsReactivexDark"
import { SkillIconsRedux } from "./icons/SkillIconsRedux"
import SkillIconsRust from "./icons/SkillIconsRust"
import { SQLiteLogo } from "./icons/SkillIconsSqlite"
import SkillIconsSvelte from "./icons/SkillIconsSvelte"
import SkillIconsTailwindcssDark from "./icons/SkillIconsTailwindcssDark"
import SkillIconsTypescript from "./icons/SkillIconsTypescript"
import { XStateIcon } from "./icons/XState"

export type Tech =
	| "blender"
	| "sqlite"
	| "drizzle"
	| "prisma"
	| "figma"
	| "rust"
	| "playwright"
	| "next"
	| "react"
	| "tailwind"
	| "typescript"
	| "node"
	| "astro"
	| "svelte"
	| "linux"
	| "photoshop"
	| "camera"
	| "rxjs"
	| "electron"
	| "redux"
	| "xstate"
	| "opentui"
	| "bun"
	| "sveltekit"
	| "javascript"
type Data = Record<Tech, { name: string; Icon?: React.FC }>

const techstacks: Data = {
	bun: { name: "Bun" },
	sveltekit: { name: "SvelteKit" },
	javascript: { name: "JavaScript" },
	blender: { name: "Blender", Icon: () => <SkillIconsBlenderDark /> },
	opentui: { name: "OpenTui" },
	xstate: { name: "XState Store", Icon: () => <XStateIcon /> },
	figma: {
		name: "Figma",
		Icon: () => <SkillIconsFigmaDark />
	},
	astro: {
		name: "Astro",
		Icon: () => <SkillIconsAstro />
	},
	linux: {
		name: "Linux",
		Icon: () => <SkillIconsLinuxDark />
	},
	next: {
		name: "Next.js",
		Icon: () => <SkillIconsNextjsDark />
	},
	photoshop: {
		name: "Photoshop",
		Icon: () => <SkillIconsPhotoshop />
	},
	camera: {
		name: "Camera",
		Icon: () => <img src="/images/projects/camera.svg" alt="" />
	},
	react: {
		name: "React",
		Icon: () => <SkillIconsReactDark />
	},
	sqlite: {
		name: "SQLite",
		Icon: () => <SQLiteLogo />
	},
	drizzle: {
		name: "Drizzle",
		Icon: () => <DrizzleLogo />
	},
	rust: {
		name: "Rust",
		Icon: () => <SkillIconsRust />
	},
	rxjs: {
		name: "RxJS",
		Icon: () => <SkillIconsReactivexDark />
	},
	svelte: {
		name: "Svelte",
		Icon: () => <SkillIconsSvelte />
	},
	tailwind: {
		name: "Tailwind",
		Icon: () => <SkillIconsTailwindcssDark />
	},
	typescript: {
		name: "TypeScript",
		Icon: () => <SkillIconsTypescript />
	},
	electron: {
		name: "Electron",
		Icon: () => <SkillIconsElectron />
	},
	node: {
		name: "NodeJs",
		Icon: () => <SkillIconsNodejsDark />
	},
	prisma: {
		name: "Prisma",
		Icon: () => <PrismaLogo />
	},
	playwright: {
		name: "Playwright",
		Icon: () => <PlaywrightLogo />
	},
	redux: {
		name: "Redux",
		Icon: () => <SkillIconsRedux />
	}
}

type Props = {
	techs: readonly Tech[]
}

export function TechStackList({ techs }: Props) {
	return (
		<ul
			className="flex flex-col gap-x-4 text-lg gap-y-1 text-orange"
			aria-label="Featured technologies"
		>
			{techs.map((key) => {
				const techstack = techstacks[key]
				if (!techstack) {
					throw new TypeError(`Invalid techstack: ${key}`)
				}

				return <li key={key}>{techstack.name}</li>
			})}
		</ul>
	)
}

export function TechStack({ techs }: Props) {
	return (
		<div className="flex flex-wrap  gap-2 md:gap-4 justify-start">
			{techs.map((key) => {
				const data = techstacks[key.toLowerCase()]
				if (!data) {
					console.error(`Tech ${key} not found`)
				}
				const { Icon, name } = data

				return (
					<div key={key} className="flex items-center gap-2 text-sm text-gray2">
						<span className="size-8 shrink-0 sepia-70 [&_svg]:size-full">
							<Icon />
						</span>
						<span>{name}</span>
					</div>
				)
			})}
		</div>
	)
}
