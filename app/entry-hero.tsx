import { Button } from "./components/button"
import { GlitchText } from "./components/glitchText"
import { SectionContent, SectionLayout } from "./components/section"

export function EntryHero() {
	return (
		<SectionLayout className="ember-crossings">
			<SectionContent className="hero-content p-6 lg:p-8">
				<hgroup className="mb-8 ">
					<h1 className="text-yellow">Christofer Koeth</h1>
					<GlitchText as={"h2"} className="text-base text-gray1 leading-tight">
						{`Fullstack Developer &
						Designer`}
					</GlitchText>
				</hgroup>

				<div className="flex gap-2">
					<Button
						className="flex"
						color="yellow"
						as="a"
						href="mailto:imchris@tuta.io"
					>
						Say hi
					</Button>
				</div>
				<p className="text-gray2 ">
					{`I like code, design and art. Always looking for new challenges.`}
				</p>
			</SectionContent>
		</SectionLayout>
	)
}
