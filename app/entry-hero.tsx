import { Button } from "./components/button";
import { GlitchText } from "./components/glitchText";
import { SectionContent, SectionLayout } from "./components/section";

export function EntryHero() {
  return (
    <SectionLayout className="flex flex-col ">
      <SectionContent>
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
        <p className="mb-4 text-gray2 ">
          {`I like code, design and art. Always looking for new challenges.`}
        </p>
      </SectionContent>
    </SectionLayout>
  );
}
