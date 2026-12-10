import { Slot } from "radix-ui/slot"
import { cn } from "app/lib/helper"
import "./section.css"
import type { ReactNode } from "react"

function SectionContent({
	children,
	className,
	classWrapper
}: {
	children: ReactNode
	className?: string
	classWrapper?: string
}) {
	return (
		<div className={cn("grid-frame section-content", classWrapper)}>
			<div className={cn("section-inner", className)}>{children}</div>
		</div>
	)
}

function SectionLayout({
	children,
	className,
	asChild,
	border = "major"
}: {
	children: ReactNode
	className?: string
	asChild?: boolean
	border?: "major" | "minor"
}) {
	const Root = asChild ? Slot : "section"

	return (
		<Root className={cn("section-band", className)} data-border={border}>
			{children}
		</Root>
	)
}

export { SectionContent, SectionLayout }
