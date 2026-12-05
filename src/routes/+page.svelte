<script lang="ts">
	import * as Avatar from "#lib/components/ui/avatar/index.js";
	import * as Card from "#lib/components/ui/card/index.js";
	import { Badge } from "#lib/components/ui/badge/index.js";
	import { Button } from "#lib/components/ui/button/index.js";
	import { Separator } from "#lib/components/ui/separator/index.js";
	import ArrowUpRightIcon from "@lucide/svelte/icons/arrow-up-right";
	import AwardIcon from "@lucide/svelte/icons/award";
	import BriefcaseIcon from "@lucide/svelte/icons/briefcase";
	import GraduationCapIcon from "@lucide/svelte/icons/graduation-cap";
	import MailIcon from "@lucide/svelte/icons/mail";
	import MoonIcon from "@lucide/svelte/icons/moon";
	import SunIcon from "@lucide/svelte/icons/sun";
	import { ModeWatcher, toggleMode } from "mode-watcher";

	const profile = {
		name: "Kevin Kowalewski",
		initials: "YN",
		avatar: "https://avatars.githubusercontent.com/u/9099021?v=4",
		role: "Software Engineer",
		tagline:
			"Software engineer with 8 years of industry experience building distributed systems at scale.  Outside of work, I enjoy spending time with my dog, playing guitar and exercising. ",
		email: "kowalewski.ke@gmail.com",
		links: [
			{ label: "GitHub", href: "https://github.com/kevinkowalew" },
			{
				label: "LinkedIn",
				href: "https://www.linkedin.com/in/kowalewskik/",
			},
		],
	};

	const education = [
		{
			school: "Carleton College",
			image: "https://i.pinimg.com/474x/86/96/54/869654fdd39f0c07bf55edbe079106a6.jpg",
			initials: "CC",
			degree: "B.A. in Computer Science & Music",
			period: "2014 – 2018",
			details:
				"Graduated with top honors for exemplary performance in senior integrative exercise.",
		},
	];

	// One entry per company, newest role first. location and period are optional.
	const experience = [
		{
			company: "CrowdStrike",
			image: "https://media.licdn.com/dms/image/v2/C560BAQFxQkzeHZxIYg/company-logo_200_200/company-logo_200_200/0/1633985771177/crowdstrike_logo?e=1798070400&v=beta&t=JhZ0ZK4wLiECstIwPqJd_hvit6wDRCwjAb-TEWW2r2w",
			initials: "CS",
			roles: [
				{
					title: "Software Engineer III, Reliability",
					location: "Remote",
					period: "Sept 2022 - Present",
					highlights: [
						"Built the live site incident management system used by all product engineering teams at CrowdStrike",
						"Managed high-impact live site incidents, driving internal coordination for swift resolution and stakeholder alignment",
					],
					skills: [
						"Go",
						"Kubernetes",
						"Kafka",
						"OpenSearch",
						"Temporal",
						"Prometheus",
						"Grafana",
						"Argo",
						"Helm",
						"Chef",
					],
				},
				{
					title: "Software Engineer II, Reliability",
					location: "Remote",
					period: "Sept 2022 - Present",
					highlights: [
						"Built the live site incident management system used by all product engineering teams at CrowdStrike",
						"Managed high-impact live site incidents, driving internal coordination for swift resolution and stakeholder alignment",
					],
					skills: [
						"Go",
						"Kubernetes",
						"Kafka",
						"OpenSearch",
						"Temporal",
						"Prometheus",
						"Grafana",
						"Argo",
						"Helm",
						"Chef",
					],
				},
			],
		},
		{
			company: "Sprout Social",
			image: "https://media.licdn.com/dms/image/v2/D560BAQEVxFRzECCCcg/company-logo_200_200/company-logo_200_200/0/1689178402717/sprout_social_inc__logo?e=1798070400&v=beta&t=vc2YrZs9z6CPG02JMxT6b4IXOisyxEvcPViHaFJYN-c",
			initials: "SS",
			roles: [
				{
					title: "Senior Software Engineer",
					location: "",
					period: "",
					highlights: [],
					skills: [
						"Java",
						"Python",
						"Kubernetes",
						"OpenSearch",
						"Chef",
						"Jenkins",
						"HBase",
						"Hadoop",
						"Spark",
					],
				},
				{
					title: "Software Engineer",
					location: "",
					period: "",
					highlights: [],
					skills: [
						"Java",
						"Python",
						"Kubernetes",
						"OpenSearch",
						"Chef",
						"Jenkins",
						"HBase",
						"Hadoop",
						"Spark",
					],
				},
			],
		},
	];

	// Placeholder: replace with your awards. An empty list hides the section.
	const awards = [
		{
			title: "Computer Science Senior Thesis Distinction",
			issuer: "Carleton College",
			date: "2018",
			description:
				"Received top honors for exemplary performance in senior integrative exercise.  Led a team of six students in the development of a cross platform mobile app.",
		},
		{
			title: "Carleton College Startup Competition Finalist",
			issuer: "Carleton College",
			date: "2017",
			description:
				"Independently build an iOS app for music sharing and was selected as a finalist in Carleton College's 2017 startup copmetition.  Presented a pitch deck to Carleton College alumni from notable investment firms.",
		},
	];

	// Logo slugs come from https://simpleicons.org. Add one for each new skill.
	const logos: Record<string, string> = {
		SvelteKit: "svelte",
		Go: "go",
		Kubernetes: "kubernetes",
		Kafka: "apachekafka",
		Helm: "helm",
		OpenSearch: "opensearch",
		Temporal: "temporal",
		TypeScript: "typescript",
		PostgreSQL: "postgresql",
		JavaScript: "javascript",
		"Node.js": "nodedotjs",
		CSS: "css",
		AWS: "aws",
		Argo: "argo",
		Chef: "chef",
		Java: "java",
		Prometheus: "prometheus",
		Grafana: "grafana",
		HBase: "apachehbase",
		Hadoop: "apachehadoop",
		Spark: "apachespark",
		Python: "python",
	};

	const posts = [
		{
			title: "Homelab Adventures",
			date: "2026-11-12",
			summary:
				"Reflections on self hosting services over the past 2 years",
			href: "#",
		},
	];

	const nav = [
		{ label: "Education", href: "#education" },
		{ label: "Experience", href: "#experience" },
		...(awards.length ? [{ label: "Awards", href: "#awards" }] : []),
		{ label: "Blog", href: "#blog" },
	];

	const dateFormat = new Intl.DateTimeFormat("en-US", {
		dateStyle: "medium",
		timeZone: "UTC",
	});
</script>

<svelte:head>
	<title>{profile.name} | {profile.role}</title>
	<meta name="description" content={profile.tagline} />
</svelte:head>

<ModeWatcher />

<div class="bg-background text-foreground min-h-screen">
	<header class="bg-background/80 sticky top-0 z-10 border-b backdrop-blur">
		<div
			class="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 px-4 py-3"
		>
			<a href="#top" class="font-semibold">{profile.name}</a>
			<nav aria-label="Main" class="flex flex-wrap gap-1">
				{#each nav as item (item.href)}
					<Button href={item.href} variant="ghost" size="sm">
						{item.label}
					</Button>
				{/each}
				<Button
					variant="ghost"
					size="icon"
					onclick={toggleMode}
					aria-label="Toggle dark mode"
				>
					<SunIcon class="dark:hidden" />
					<MoonIcon class="hidden dark:block" />
				</Button>
			</nav>
		</div>
	</header>

	<main id="top" class="mx-auto max-w-3xl px-4">
		<!-- Intro -->
		<section class="py-16 sm:py-24">
			<Badge variant="secondary">{profile.role}</Badge>
			<div class="mt-4 flex items-center gap-4">
				<Avatar.Root class="size-16 sm:size-20">
					<Avatar.Image
						src={profile.avatar}
						alt="Portrait of {profile.name}"
					/>
					<Avatar.Fallback class="text-xl">
						{profile.initials}
					</Avatar.Fallback>
				</Avatar.Root>
				<h1 class="text-3xl font-bold tracking-tight sm:text-5xl">
					Hi, I'm {profile.name.split(" ").at(0)}
				</h1>
			</div>
			<p class="text-muted-foreground mt-4 max-w-xl text-lg">
				{profile.tagline}
			</p>
			<div class="mt-8 flex flex-wrap gap-3">
				<Button href={"mailto:" + profile.email}>
					<MailIcon /> Get in touch
				</Button>
				{#each profile.links as link (link.label)}
					<Button
						href={link.href}
						variant="outline"
						target="_blank"
						rel="noopener noreferrer"
					>
						{link.label}
						<ArrowUpRightIcon />
					</Button>
				{/each}
			</div>
		</section>

		<Separator />

		<section id="education" class="scroll-mt-28 py-16">
			<h2 class="flex items-center gap-2 text-2xl font-semibold">
				<GraduationCapIcon class="size-6" /> Education
			</h2>
			<div class="mt-6 grid gap-4">
				{#each education as item (item.school)}
					<Card.Root>
						<Card.Header class="flex items-center gap-4">
							<Avatar.Root
								class="size-12 shrink-0 rounded-lg after:rounded-lg"
							>
								<Avatar.Image
									src={item.image}
									alt="{item.school} logo"
									class="rounded-lg object-contain"
								/>
								<Avatar.Fallback class="rounded-lg">
									{item.initials}
								</Avatar.Fallback>
							</Avatar.Root>
							<div class="grid gap-1">
								<Card.Title>{item.degree}</Card.Title>
								<Card.Description>
									{item.school} · {item.period}
								</Card.Description>
							</div>
						</Card.Header>
						<Card.Content>
							<p class="text-sm">{item.details}</p>
						</Card.Content>
					</Card.Root>
				{/each}
			</div>
		</section>

		<Separator />

		<!-- Work experience -->
		<section id="experience" class="scroll-mt-28 py-16">
			<h2 class="flex items-center gap-2 text-2xl font-semibold">
				<BriefcaseIcon class="size-6" /> Experience
			</h2>
			<div class="mt-6 grid gap-4">
				{#each experience as job (job.company)}
					<Card.Root>
						<Card.Header class="flex items-center gap-4">
							<Avatar.Root
								class="size-12 shrink-0 rounded-lg after:rounded-lg"
							>
								<Avatar.Image
									src={job.image}
									alt="{job.company} logo"
									class="rounded-lg object-contain"
								/>
								<Avatar.Fallback class="rounded-lg">
									{job.initials}
								</Avatar.Fallback>
							</Avatar.Root>
							<Card.Title>{job.company}</Card.Title>
						</Card.Header>
						<Card.Content>
							<!-- Roles are linked from newest (top) to oldest -->
							<ol>
								{#each job.roles as role, index (role.title)}
									{@const linked = job.roles.length > 1}
									{@const hasOlder =
										index < job.roles.length - 1}
									<li
										class={[
											"relative",
											linked && "pl-8",
											hasOlder && "pb-8",
										]}
									>
										{#if linked}
											<!-- Node: filled for the newest role -->
											<span
												aria-hidden="true"
												class={[
													"border-primary absolute top-1 left-0 size-4 rounded-full border-2 bg-primary",
												]}
											></span>
										{/if}
										{#if hasOlder}
											<!-- Line down to the next (older) role -->
											<span
												aria-hidden="true"
												class="bg-muted-foreground absolute top-6 bottom-0 left-[7.5px] w-px"
											></span>
										{/if}
										<div class="grid gap-3">
											<div class="grid gap-1">
												<h3 class="font-medium">
													{role.title}
												</h3>
												{#if role.period || role.location}
													<p
														class="text-muted-foreground text-sm"
													>
														{[
															role.period,
															role.location,
														]
															.filter(Boolean)
															.join(" · ")}
													</p>
												{/if}
											</div>
											{#if role.highlights.length}
												<ul
													class="list-disc space-y-1 pl-5 text-sm"
												>
													{#each role.highlights as highlight (highlight)}
														<li>{highlight}</li>
													{/each}
												</ul>
											{/if}
											<div class="flex flex-wrap gap-2">
												{#each role.skills as skill (skill)}
													<Badge
														variant="outline"
														class="h-7 gap-1.5"
													>
														{#if skill == "Java"}
															<span
																clAss="rounded-sm bg-white p-0.5"
															>
																<img
																	src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQClSrSy94fg7Y6VBv-HfVvCjzl17kfQTea2fOVE5oDAuSUA4wrpvxTEMY&s=10

												]}"
																	alt=""
																	class="size-3.5"
																/>
															</span>
														{:else if logos[skill]}
															<!-- White backing keeps dark logos visible in dark mode -->
															<span
																class="rounded-sm bg-white p-0.5"
															>
																<img
																	src="https://cdn.simpleicons.org/{logos[
																		skill
																	]}"
																	alt=""
																	class="size-3.5"
																/>
															</span>
														{/if}
														{skill}
													</Badge>
												{/each}
											</div>
										</div>
									</li>
								{/each}
							</ol>
						</Card.Content>
					</Card.Root>
				{/each}
			</div>
		</section>

		{#if awards.length}
			<Separator />

			<!-- Awards -->
			<section id="awards" class="scroll-mt-28 py-16">
				<h2 class="flex items-center gap-2 text-2xl font-semibold">
					<AwardIcon class="size-6" /> Awards
				</h2>
				<div class="mt-6 grid gap-4">
					{#each awards as award (award.title + award.date)}
						<Card.Root>
							<Card.Header>
								<Card.Title>{award.title}</Card.Title>
								<Card.Description>
									{[award.issuer, award.date]
										.filter(Boolean)
										.join(" · ")}
								</Card.Description>
							</Card.Header>
							{#if award.description}
								<Card.Content>
									<p class="text-sm">{award.description}</p>
								</Card.Content>
							{/if}
						</Card.Root>
					{/each}
				</div>
			</section>
		{/if}

		<Separator />

		<!-- Blog -->
		<section id="blog" class="scroll-mt-28 py-10">
			<h2 class="text-2xl font-semibold">Blog</h2>
			<div class="mt-6 grid gap-4">
				{#each posts as post (post.title)}
					<a
						href={post.href}
						class="group focus-visible:ring-ring block rounded-xl outline-none focus-visible:ring-2"
					>
						<Card.Root
							class="group-hover:bg-muted/50 transition-colors"
						>
							<Card.Header>
								<Card.Description>
									<time datetime={post.date}>
										{dateFormat.format(new Date(post.date))}
									</time>
								</Card.Description>
								<Card.Title
									class="flex items-center justify-between gap-2"
								>
									{post.title}
									<ArrowUpRightIcon class="size-4 shrink-0" />
								</Card.Title>
							</Card.Header>
							<Card.Content>
								<p class="text-muted-foreground text-sm">
									{post.summary}
								</p>
							</Card.Content>
						</Card.Root>
					</a>
				{/each}
			</div>
		</section>
	</main>
</div>
