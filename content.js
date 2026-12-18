// Shared content keeps the homepage and curriculum vitae consistent.
// Topics summarize both published papers and work currently under review.
const researchTopics = [
	"Diffusion Language Models & Efficient Decoding",
	"Language Model Safety & Alignment",
	"Hate Speech Detection",
];
function researchTopicMarkup(tags = false) {
	const escapeText = (text) => text.replace(/&/g, "&amp;");
	return tags
		? researchTopics
				.map((topic) => `<span>${escapeText(topic)}</span>`)
				.join("")
		: researchTopics.map(escapeText).join(" · ");
}
const publications = [
	{
		title: "Adaptive Steering and Remasking for Safe Generation in Diffusion Language Models",
		authors: "<strong>Yejin Lee</strong>, Ungsik Kim, Yo-Sub Han",
		venue: "ICLR",
		year: "2027",
		status: "published",
		url: "https://arxiv.org/abs/2605.13043",
		pdf: "https://arxiv.org/pdf/2605.13043",
		code: "https://github.com/leeyejin1231/DLM_Steering",
	},
	{
		title: "CRaFT: Circuit-Guided Refusal Feature Selection via Cross-Layer Transcoders",
		authors:
			"Su-Hyeon Kim, Hyundong Jin, <strong>Yejin Lee</strong>, Yo-Sub Han",
		venue: "AAAI",
		year: "2027",
		status: "published",
		url: "https://arxiv.org/abs/2604.01604",
		pdf: "https://arxiv.org/pdf/2604.01604",
	},
	{
		title: "RV-HATE: Reinforced Multi-Module Voting for Implicit Hate Speech Detection",
		authors: "<strong>Yejin Lee</strong>, Hyeseon An, Yo-Sub Han",
		venue: "ACL",
		year: "2026",
		status: "published",
		url: "https://arxiv.org/abs/2510.10971",
		pdf: "https://arxiv.org/pdf/2510.10971",
	},
	{
		title: "AmpleHate: Amplifying the Attention for Versatile Implicit Hate Detection",
		authors:
			"<strong>Yejin Lee</strong>, Joonghyuk Hahn, Hyeseon An, Yo-Sub Han",
		venue: "EMNLP",
		year: "2025",
		status: "published",
		url: "https://aclanthology.org/2025.emnlp-main.1469/",
		linkLabel: "ACL Anthology",
		pdf: "https://aclanthology.org/2025.emnlp-main.1469.pdf",
	},
	{
		title: "Balance-Aware Pivot Selection for Parallel Diffusion LLM Decoding",
		authors: "<strong>Yejin Lee</strong>, Hyundong Jin, Yo-Sub Han",
		venue: "arXiv",
		year: "2026",
		status: "under-review",
		url: "https://arxiv.org/abs/2610.26040",
		pdf: "https://arxiv.org/pdf/2610.26040",
	},
	{
		title: "How Does the Thinking Step Influence Model Safety? An Entropy-based Safety Reminder for LRMs",
		authors:
			"Su-Hyeon Kim, Hyundong Jin, <strong>Yejin Lee</strong>, Yo-Sub Han",
		venue: "arXiv",
		year: "2026",
		status: "under-review",
		url: "https://arxiv.org/abs/2601.03662",
		pdf: "https://arxiv.org/pdf/2601.03662",
	},
	// Latest title verified against arXiv:2510.10961v5.
	{
		title: "A Unified Benchmark for Detecting, Recovering and Detoxifying Obfuscated Korean Toxicity",
		authors:
			"<strong>Yejin Lee</strong>, Su-Hyeon Kim, Hyundong Jin, Dayoung Kim, Yeonsoo Kim, Yo-Sub Han",
		venue: "arXiv",
		year: "2025",
		status: "under-review",
		url: "https://arxiv.org/abs/2510.10961",
		pdf: "https://arxiv.org/pdf/2510.10961",
	},
];
const experience = [
	{
		title: "LG Electronics",
		detail: "R&D Software",
		date: "Jan 2024 – May 2024",
	},
	{
		title: "Crois",
		detail: "AI Research Intern",
		date: "Sep 2023 – Dec 2023",
	},
];
const education = [
	{
		title: "Yonsei University",
		detail: "Doctoral Student in Computer Science and Engineering",
		date: "Sep 2024 – Present",
	},
	{
		title: "Sungkyunkwan University",
		detail: "B.S. in Computer Science and Engineering",
		date: "Feb 2021 – Feb 2024",
	},
	// {
	// 	title: "Sungkyunkwan University",
	// 	note: "Transfer",
	// 	detail: "B.S. in Computer Science and Engineering",
	// 	date: "Feb 2021 – Feb 2024",
	// },
	{
		title: "Seoul Jungsu Campus of Korea Polytechnics",
		detail: "Associate Degree in Information and Communication Systems",
		date: "Mar 2018 – Feb 2020",
	},
];
const cvEducation = education;
const activities = [
	{
		title: "3rd boostcamp AI Tech · NLP Track",
		detail: "NAVER Connect Foundation",
		date: "Jan 2022 – Jun 2022",
	},
	{
		title: "Industry–Academic Collaboration Project",
		detail: "Sungkyunkwan University & Shinhan Bank",
		date: "May 2021 – Dec 2021",
	},
];
const awards = [
	{
		year: "2023",
		title: "3rd K-AI Manufacturing Data Analysis Competition",
		organization:
			"KAIST · Ministry of SMEs and Startups · Smart Manufacturing Innovation Promotion Group",
		result: "Grand Prize",
		includeInCV: true,
	},
	{
		year: "2022, 2023",
		title: "Outstanding Open Source Software Student",
		organization: "College of Software, Sungkyunkwan University",
		result: "Encouragement Award",
		includeInCV: true,
	},
	{
		year: "2023",
		title: "2023 AI HACKATHON",
		organization: "Udemy Curation · Wanted · JoCoding",
		result: "3rd Place",
		includeInCV: true,
	},
	{
		year: "2023",
		title: "Spring Research Paper and Project Presentation",
		organization: "College of Software, Sungkyunkwan University",
		result: "Best Presentation Award",
		includeInCV: true,
	},
	{
		year: "2023",
		title: "4th Undergraduate AI × BOOKATHON",
		organization:
			"Sungkyunkwan University · Industry–Academic–Research Innovation Council",
		result: "Encouragement Award",
		includeInCV: true,
	},
	{
		year: "2022",
		title: "Jeju ICT Innovation Square Idea Competition",
		organization: "Jeju Industry–University Cooperation Foundation",
		result: "Encouragement Award",
	},
	{
		year: "2022",
		title: "1st 9oormthon",
		organization: "kakao · goorm",
		result: "Grand Prize",
	},
];
function entries(items) {
	return items
		.map(
			(item) =>
				`<article class="entry"><div><h3>${item.title}${item.note ? ` <span class="entry-note">(${item.note})</span>` : ""}</h3><p>${item.detail}</p></div><span class="date">${item.date}</span></article>`,
		)
		.join("");
}
function papers(status) {
	const groups = [
		{ status: "published", label: "Published" },
		{ status: "under-review", label: "Under review" },
	];
	return groups
		.filter((group) => !status || group.status === status)
		.map((group) => {
			const items = publications.filter((p) => p.status === group.status);
			if (!items.length) return "";
			return `<div class="publication-group"><h3 class="publication-group-title">${group.label}</h3>${items
				.map((p) => {
					const url =
						p.url ||
						"https://scholar.google.com/scholar?q=" +
							encodeURIComponent(p.title);
					const label =
						p.linkLabel || (p.url ? "arXiv" : "Google Scholar");
					return `<article class="publication"><div class="venue"><strong>${p.venue}</strong>${p.year}</div><div><h4><a href="${url}" target="_blank" rel="noopener noreferrer">${p.title}</a></h4><p class="authors">${p.authors}</p><div class="paper-links"><a class="paper-link" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="View ${p.title} on ${label}">${label} ↗</a>${p.pdf ? `<a class="paper-link" href="${p.pdf}" target="_blank" rel="noopener noreferrer" aria-label="Read PDF of ${p.title}">PDF ↗</a>` : ""}${p.code ? `<a class="paper-link" href="${p.code}" target="_blank" rel="noopener noreferrer" aria-label="View code for ${p.title}">Code ↗</a>` : ""}</div></div></article>`;
				})
				.join("")}</div>`;
		})
		.join("");
}
function honors(items = awards) {
	return `<ol class="awards-list">${items.map((a) => `<li class="award"><span class="date">${a.year.replace(", ", ",<br>")}</span><div><h3>${a.title}</h3><p>${a.organization}</p><span class="award-result">${a.result}</span></div></li>`).join("")}</ol>`;
}
document.querySelectorAll("[data-content]").forEach((el) => {
	const renderers = {
		"research-tags": () => researchTopicMarkup(true),
		"research-topics": () => researchTopicMarkup(),
		publications: papers,
		"published-publications": () => papers("published"),
		experience: () => entries(experience),
		education: () => entries(education),
		"cv-education": () => entries(cvEducation),
		activities: () => entries(activities),
		awards: honors,
		"cv-awards": () => honors(awards.filter((a) => a.includeInCV)),
	};
	if (renderers[el.dataset.content])
		el.innerHTML = renderers[el.dataset.content]();
});
const printButton = document.querySelector("[data-print]");
if (printButton) printButton.addEventListener("click", () => window.print());
if ("IntersectionObserver" in window) {
	const observer = new IntersectionObserver(
		(items) =>
			items.forEach((item) => {
				if (item.isIntersecting) {
					document
						.querySelectorAll('nav a[href^="#"]')
						.forEach((link) => {
							if (link.hash === "#" + item.target.id)
								link.setAttribute("aria-current", "location");
							else link.removeAttribute("aria-current");
						});
				}
			}),
		{ rootMargin: "-15% 0px -65% 0px", threshold: 0 },
	);
	document
		.querySelectorAll("main section[id]")
		.forEach((el) => observer.observe(el));
}
