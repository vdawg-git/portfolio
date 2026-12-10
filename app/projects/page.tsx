import { GlitchText } from "app/components/glitchText"
import { Projects } from "app/components/projects"
import { SectionContent, SectionLayout } from "app/components/section"

export const metadata = {
	title: "Projects",
	description: "Some stuff I created"
}

export default function Page() {
	return (
		<>
			<SectionLayout>
				<SectionContent>
					<GlitchText
						as="h1"
						className="font-semibold text-lg sm:text-xl tracking-tighter"
					>
						Projects
					</GlitchText>
				</SectionContent>
			</SectionLayout>

			<Projects />
		</>
	)
}
