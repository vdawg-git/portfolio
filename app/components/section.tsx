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
	borderTop = "double",
	classInner
}: {
	children: ReactNode
	className?: string
	asChild?: boolean
	border?: "major" | "minor"
	borderTop?: "double" | "single"
	classInner?: string
}) {
	const Root = asChild ? Slot : "section"

	return (
		<div
			className={cn(styles.sectionBand, className)}
			data-border={border}
			data-border-top={borderTop}
		>
			<Side side="left" />
			<Root className={cn("border-t-2 border-double", classInner)}>
				{children}
			</Root>
			<Side side="right" />
		</div>
	)
}

function Side({ side }: { side: "left" | "right" }) {
	return <div aria-hidden="true" data-side={side} className={styles.side} />
}

export { SectionContent, SectionLayout }
