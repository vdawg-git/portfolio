import Link from "next/link"
import styles from "./projects.module.css"

import { getProjects } from "app/projects/utils"
import clsx from "clsx"
import type { MarkdownData } from "app/lib/markdown"
import type React from "react"
import { SectionContent, SectionLayout } from "./section"

export function Projects() {
	const projects = getProjects()

	return (
		<SectionLayout className="ember-crossings projects-band h-full grow">
			<SectionContent className={styles.projects}>
				{projects
					.sort((a, b) => {
						if (Number(a.metadata.sort) > Number(b.metadata.sort)) {
							return -1
						}
						return 1
					})
					.map((data) => ProjectItem(data))}
			</SectionContent>

			<div className={styles.projectsGlow} aria-hidden="true" />
		</SectionLayout>
	)
}

function ProjectItem({ metadata, slug }: MarkdownData) {
	return (
		<Link
			href={`/projects/${slug}`}
			className={`${styles.projectCell} group`}
			key={slug}
		>
			{metadata.image && (
				<Link
					key={slug}
					className="flex shrink-0 justify-center self-center"
					href={`/projects/${slug}`}
				>
					<img
						src={metadata.image}
						alt={metadata.title}
						width={144}
						height={144}
						className={clsx(
							styles.imgFilter,
							"p-2 max-h-[144px]        object-cover min-h-[144px]",
							!metadata.pixelate && "md:[--pixelate:url(#pixelate)]"
						)}
					/>
				</Link>
			)}
			<div className="flex flex-col justify-between grow items-start p-2 sm:p-[1ch]">
				<div>
					<h2
						className="text-base  text-fg         tracking-tight"
						style={
							{ "--c": `var(--color-${metadata.color})` } as React.CSSProperties
						}
					>
						{metadata.title}
					</h2>
					<p className="text-gray2">{metadata.summary}</p>
				</div>
			</div>
		</Link>
	)
}
