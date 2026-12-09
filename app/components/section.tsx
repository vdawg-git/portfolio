import { Slot } from "radix-ui/slot";
import { cn } from "app/lib/helper";
import { ReactNode } from "react";

function SectionContent({
  children,
  className,
  asChild,
}: {
  children: ReactNode;
  className?: string;
  asChild?: boolean;
}) {
  const Root = asChild ? Slot : "div";

  return (
    <Root className="mx-auto w-full min-w-0 lg:max-w-4xl xl:max-w-5xl border border-blue px-4 lg:px-6">
      <div
        className={cn(
          "w-full [border-style:double] border-0 border-t-4 leading-[1.1] [border-width:4px]",
          className,
        )}
      >
        {children}
      </div>
    </Root>
  );
}

function SectionLayout({
  children,
  className,
  asChild,
}: {
  children: ReactNode;
  className?: string;
  asChild?: boolean;
}) {
  const Root = asChild ? Slot : "section";

  return (
    <Root
      className={cn(
        "w-full px-4 border-0 border-t-4  border-double  lg:px-6 flex items-center",
        className,
      )}
    >
      {children}
    </Root>
  );
}

export { SectionContent, SectionLayout };
