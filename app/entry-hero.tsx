import { Button } from "./components/button"
import { GlitchText } from "./components/glitchText"
import { SectionContent, SectionLayout } from "./components/section"

export function EntryHero() {
	return (
		<SectionLayout className="ember-crossings border-t-0">
			<SectionContent className="p-6 lg:p-12 bg-bg0/40 border-t-0">
				<hgroup className="mb-8 flex flex-col gap-1">
					<h1 className="text-dimOrange text-lg">Christofer Koeth</h1>
					<GlitchText as={"h2"} className="text-2xl text-gray1 leading-tight">
						{`Fullstack Developer &
						Designer`}
					</GlitchText>
				</hgroup>

				<div className="flex justify-between text-xl gap-2">
					<p className="text-gray2 ">
						{`I like code, design and art. Always looking for new challenges.`}
					</p>

					<Button
						className="flex"
						color="yellow"
						as="a"
						href="mailto:imchris@tuta.io"
					>
						Say hi
					</Button>
				</div>
			</SectionContent>
		</SectionLayout>
	)
}
