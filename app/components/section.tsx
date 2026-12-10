import { Slot } from "radix-ui/slot"
import { cn } from "app/lib/helper"
import styles from "./section.module.css"
import type { ReactNode } from "react"

function SectionContent({
	children,
	className,
	classWrapper,
	asChild
}: {
	children: ReactNode
	className?: string
	classWrapper?: string
	asChild?: boolean
}) {
	const Root = asChild ? Slot : "div"

	return (
		<Root className={cn(styles.sectionContent, classWrapper)}>
			<div
				className={cn(
					"border-ember-faint section-inner",
					styles.sectionInner,
					className
				)}
			>
				{children}
			</div>
		</Root>
	)
}

function SectionLayout({
	children,
	className,
	asChild,
	border = "major",
	borderTop = "double"
}: {
	children: ReactNode
	className?: string
	asChild?: boolean
	border?: "major" | "minor"
	borderTop?: "double" | "single"
}) {
	const Root = asChild ? Slot : "section"

	return (
		<Root
			className={cn(styles.sectionBand, className)}
			data-border={border}
			data-border-top={borderTop}
		>
			{children}
		</Root>
	)
}

export { SectionContent, SectionLayout }
