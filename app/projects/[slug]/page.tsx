import { notFound } from "next/navigation"
import { CustomMDX } from "app/components/mdx"
import { baseUrl } from "app/sitemap"
import { getProjects } from "../utils"
import { Button } from "app/components/button"
import { TechStackList, TechStack, type Tech } from "app/components/techStack"
import { CreatedLogos } from "./CreatedLogos"
import { SectionContent, SectionLayout } from "app/components/section"
import styles from "./project-detail.module.css"
import { Metadata } from "next"

export type Parameter = {
	slug: string
}

export async function generateStaticParams(): Promise<Parameter[]> {
	const projects = getProjects()

	return projects.map(({ slug }) => ({
		slug
	}))
}

export async function generateMetadata(props: {
	params: Promise<Parameter>
}): Promise<Metadata | undefined> {
	const params = await props.params
	const project = getProjects().find((post) => post.slug === params.slug)
	if (!project) {
		return undefined
	}

	const {
		title,
		publishedAt: publishedTime,
		summary: description
	} = project.metadata

	return {
		title,
		description,
		openGraph: {
			title: `Project: ${title}`,
			description,
			type: "article",
			publishedTime,
			url: `${baseUrl}/projects/${project.slug}`
		},
		twitter: {
			card: "summary_large_image",
			title,
			description
		}
	}
}

export default async function Project(props: { params: Promise<Parameter> }) {
	const params = await props.params

	const project = getProjects().find((post) => post.slug === params.slug)

	if (!project) {
		notFound()
	}
	const { metadata, slug, content } = project

	return (
		<div className={styles.page}>
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "BlogPosting",
						headline: `Project: ${metadata.title}`,
						description: metadata.summary,
						url: `${baseUrl}/projects/${slug}`,
						author: {
							"@type": "VDawg",
							name: "Portfolio"
						}
					})
				}}
			/>

			<SectionLayout className="ember-crossings">
				<SectionContent className={styles.header} classWrapper="bg-bg0/60">
					<div className={styles.intro}>
						{metadata.image && (
							<img
								src={metadata.image}
								alt={`${metadata.title} project image`}
								width={200}
								height={200}
								loading="eager"
								className={styles.image}
							/>
						)}
						<h1
							className={`title font-semibold tracking-tighter ${styles.title}`}
							style={{ color: `var(--color-${metadata.color})` }}
						>
							{metadata.title}
						</h1>
						<p className={styles.summary}>{metadata.summary}</p>
						{metadata.link && (
							<Button
								as="a"
								href={metadata.link}
								target="_blank"
								rel="noopener noreferrer"
								color="yellow"
								className={styles.projectLink}
							>
								Take a look
							</Button>
						)}
					</div>

					{metadata.techs?.length && (
						<div className={styles.stack}>
							<h2 className={styles.stackTitle}>Tech stack</h2>
							<TechStackList techs={metadata.techs} />
						</div>
					)}
				</SectionContent>
			</SectionLayout>

			<SectionLayout border="minor">
				<SectionContent>
					<article className={`prose px-4 md:px-6 pt-8 pb-8 ${styles.article}`}>
						<CustomMDX
							source={content}
							components={{
								a: (text) => <Button as="a" {...text} color="yellow" />,
								TechStack,
								CreatedLogos
							}}
						/>
					</article>
				</SectionContent>
			</SectionLayout>
		</div>
	)
}
