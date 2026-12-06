<script lang="ts">
	import * as Avatar from "#lib/components/ui/avatar/index.js";
	import * as Card from "#lib/components/ui/card/index.js";
	import * as Collapsible from "#lib/components/ui/collapsible/index.js";
	import { Badge } from "#lib/components/ui/badge/index.js";
	import { Button } from "#lib/components/ui/button/index.js";
	import * as NavigationMenu from "#lib/components/ui/navigation-menu/index.js";
	import { navigationMenuTriggerStyle } from "#lib/components/ui/navigation-menu/navigation-menu-trigger.svelte";
	import { Separator } from "#lib/components/ui/separator/index.js";
	import ArrowUpRightIcon from "@lucide/svelte/icons/arrow-up-right";
	import AwardIcon from "@lucide/svelte/icons/award";
	import BriefcaseIcon from "@lucide/svelte/icons/briefcase";
	import FolderIcon from "@lucide/svelte/icons/folder";
	import GraduationCapIcon from "@lucide/svelte/icons/graduation-cap";
	import MailIcon from "@lucide/svelte/icons/mail";
	import MenuIcon from "@lucide/svelte/icons/menu";
	import MoonIcon from "@lucide/svelte/icons/moon";
	import SunIcon from "@lucide/svelte/icons/sun";
	import XIcon from "@lucide/svelte/icons/x";
	import { ModeWatcher, toggleMode } from "mode-watcher";

	const profile = {
		name: "Kevin Kowalewski",
		initials: "KK",
		avatar: "/images/avatar.jpeg",
		role: "Software Engineer",
		tagline:
			"A software engineer with 8 years of industry experience building distributed systems at scale.  Outside of work, I enjoy spending time with my dog, playing guitar and exercising.",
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
			image: "/images/carleton.jpeg",
			initials: "CC",
			degree: "B.A. in Computer Science & Music",
			period: "2014 – 2018",
			details:
				"Graduated with top honors for exemplary performance in senior integrative exercise.",
			// Placeholders: replace with your classes. An empty list hides them.
			classes: [
				"Data Structures",
				"Math of Computer Science",
				"Algorithms",
				"Programming Languages",
				"Computer Networks",
				"Computability & Complexity",
				"Computer Organizatrion & Architecture",
				"Operating Systems",
			],
		},
	];

	// One entry per company, newest role first. location and period are optional.
	const experience = [
		{
			company: "CrowdStrike",
			image: "/images/crowdstrike.jpeg",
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
						"Docker",
						"Kafka",
						"OpenSearch",
						"Temporal",
						"Prometheus",
						"Grafana",
						"Argo",
						"Helm",
						"Chef",
						"PostgreSQL",
						"Cassandra",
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
						"Docker",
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
			image: "/images/sprout_social.jpeg",
			initials: "SS",
			roles: [
				{
					title: "Senior Software Engineer",
					location: "Remote",
					period: "Jun 2020 - Sept 2022",
					highlights: [
						"Maintained Big Data Systems using Hadoop Ecosystem Tooling",
						"Wrote distributed batch processing jobs using Apache Spark",
						"Implemented analytics APIs exposing Elastic Search indices",
					],
					skills: [
						"Java",
						"Python",
						"Kubernetes",
						"Docker",
						"OpenSearch",
						"Chef",
						"Jenkins",
						"HBase",
						"Hadoop",
						"Spark",
						"MySQL",
					],
				},
				{
					title: "Software Engineer",
					location: "Chicago, IL",
					period: "Sept 2018 - Jun 2022",
					highlights: [
						"Independently implemented iOS product features",
						"Build internal iOS frameworks using Test Driven Development",
					],
					skills: ["Swift", "iOS"],
				},
			],
		},
	];

	// Placeholder: replace with your projects. An empty list hides the section.
	const projects = [
		{
			name: "Mug Club",
			description:
				"Designed and implemented a coffee rewards app for the Bon Appetite Management Company at Carleton College.  Boosted Bon Appetite's coffee sales profits while decreasing their overall paper cup waste.",
			skills: ["iOS", "Swift", "PostgreSQL"],
		},
		{
			name: "Homelab",
			description:
				"Self hosted Kubernetes environment serving as my Infrastructure-as-code and CI/CD control plane.",
			skills: [
				"Go",
				"Bash",
				"Kubernetes",
				"Helm",
				"Temporal",
				"Prometheus",
				"Argo",
				"Ansible",
				"Gitea",
				"Grafana",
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
		Cassandra: "apachecassandra",
		MySQL: "mysql",
		ElasticSearch: "elasticsearch",
		Swift: "Swift",
		Jenkins: "jenkins",
		iOS: "ios",
		Docker: "docker",
		Ansible: "ansible",
		Gitea: "gitea",
		Bash: "gnubash",
	};

	const posts = [
		/*
		{
			title: "Homelab Adventures",
			date: "2026-11-12",
			summary:
				"Reflections on self hosting services over the past 2 years",
			href: "#",
		},
	*/
	];

	const nav = [
		{ label: "Experience", href: "#experience" },
		{ label: "Education", href: "#education" },
		...(projects.length ? [{ label: "Projects", href: "#projects" }] : []),
		...(awards.length ? [{ label: "Awards", href: "#awards" }] : []),
		...(posts.length ? [{ label: "Blog", href: "#blog" }] : []),
	];

	// Small screen menu
	let menuOpen = $state(false);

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
		<Collapsible.Root bind:open={menuOpen}>
			<div
				class="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 px-4 py-3"
			>
				<a href="#top" class="font-semibold">{profile.name}</a>
				<div class="flex flex-wrap items-center gap-1">
					<NavigationMenu.Root
						aria-label="Main"
						class="hidden sm:flex"
					>
						<NavigationMenu.List class="flex-wrap">
							{#each nav as item (item.href)}
								<NavigationMenu.Item>
									<NavigationMenu.Link
										href={item.href}
										class={navigationMenuTriggerStyle()}
									>
										{item.label}
									</NavigationMenu.Link>
								</NavigationMenu.Item>
							{/each}
						</NavigationMenu.List>
					</NavigationMenu.Root>
					<Button
						variant="ghost"
						size="icon"
						onclick={toggleMode}
						aria-label="Toggle dark mode"
					>
						<SunIcon class="dark:hidden" />
						<MoonIcon class="hidden dark:block" />
					</Button>
					<Collapsible.Trigger>
						{#snippet child({ props })}
							<Button
								{...props}
								variant="ghost"
								size="icon"
								class="sm:hidden"
								aria-label="Toggle menu"
							>
								{#if menuOpen}
									<XIcon />
								{:else}
									<MenuIcon />
								{/if}
							</Button>
						{/snippet}
					</Collapsible.Trigger>
				</div>
			</div>

			<!-- Overlays the page so opening it doesn't shift the content -->
			<Collapsible.Content
				class="bg-background absolute inset-x-0 top-full border-b shadow-sm sm:hidden"
			>
				<nav aria-label="Mobile" class="grid gap-1 px-4 py-2">
					{#each nav as item (item.href)}
						<Button
							href={item.href}
							variant="ghost"
							class="justify-start"
							onclick={() => (menuOpen = false)}
						>
							{item.label}
						</Button>
					{/each}
				</nav>
			</Collapsible.Content>
		</Collapsible.Root>
	</header>

	<main id="top" class="mx-auto max-w-3xl px-4">
		<!-- Intro -->
		<section class="py-8 sm:py-12">
			<div class="flex items-center gap-4">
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
		<!-- Work experience -->
		<section id="experience" class="scroll-mt-28 py-8">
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
		<Separator />
		<section id="education" class="scroll-mt-28 py-8">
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
							{#if item.classes.length}
								<h3 class="mt-4 text-sm font-medium">
									Classes
								</h3>
								<ul
									class="mt-2 grid list-disc gap-x-8 gap-y-1 pl-5 text-sm sm:grid-cols-2"
								>
									{#each item.classes as course (course)}
										<li>{course}</li>
									{/each}
								</ul>
							{/if}
						</Card.Content>
					</Card.Root>
				{/each}
			</div>
		</section>

		{#if projects.length}
			<Separator />

			<!-- Projects -->
			<section id="projects" class="scroll-mt-28 py-8">
				<h2 class="flex items-center gap-2 text-2xl font-semibold">
					<FolderIcon class="size-6" /> Projects
				</h2>
				<div class="mt-6 grid gap-4 sm:grid-cols-2">
					{#each projects as project (project.name)}
						<a
							href={project.href}
							target="_blank"
							rel="noopener noreferrer"
							class="group focus-visible:ring-ring block rounded-xl outline-none focus-visible:ring-2"
						>
							<Card.Root
								class="group-hover:bg-muted/50 h-full transition-colors"
							>
								<Card.Header>
									<Card.Title
										class="flex items-center justify-between gap-2"
									>
										{project.name}
										<ArrowUpRightIcon
											class="size-4 shrink-0"
										/>
									</Card.Title>
									<Card.Description>
										{project.description}
									</Card.Description>
								</Card.Header>
								<Card.Content
									class="flex flex-col flex-wrap gap-2"
								>
									<div class="flex flex-wrap gap-2">
										{#each project.skills as skill (skill)}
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
								</Card.Content>
							</Card.Root>
						</a>
					{/each}
				</div>
			</section>
		{/if}

		<Separator />

		{#if awards.length}
			<Separator />

			<!-- Awards -->
			<section id="awards" class="scroll-mt-28 py-8">
				<h2 class="flex items-center gap-2 text-2xl font-semibold">
					<AwardIcon class="size-6" /> Awards
				</h2>
				<div class="mt-6 grid gap-4 sm:grid-cols-2">
					{#each awards as award (award.title + award.date)}
						<Card.Root class="h-full">
							<Card.Header>
								<Card.Title>{award.title}</Card.Title>
								<Card.Description>
									{award.description}
								</Card.Description>
							</Card.Header>
							<Card.Content class="mt-auto flex flex-wrap gap-2">
								{#each [award.issuer, award.date].filter(Boolean) as label (label)}
									<Badge variant="outline">{label}</Badge>
								{/each}
							</Card.Content>
						</Card.Root>
					{/each}
				</div>
			</section>
		{/if}

		{#if posts.length}
			<Separator />

			<!-- Blog -->
			<section id="blog" class="scroll-mt-28 py-8">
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
											{dateFormat.format(
												new Date(post.date),
											)}
										</time>
									</Card.Description>
									<Card.Title
										class="flex items-center justify-between gap-2"
									>
										{post.title}
										<ArrowUpRightIcon
											class="size-4 shrink-0"
										/>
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
		{/if}
	</main>
</div>
