export const navLinks = [
	{ label: 'Home', href: '#home' },
	{ label: 'Schedule', href: '#schedule' },
	{ label: 'Membership', href: '#membership' },
	{ label: 'About', href: '#about' }
] as const;

export const footerLinks = [
	{ label: 'Home', href: '#home' },
	{ label: 'Schedule', href: '#schedule' },
	{ label: 'Membership', href: '#membership' },
	{ label: 'About', href: '#about' }
] as const;

export const days = [
	'Monday',
	'Tuesday',
	'Wednesday',
	'Thursday',
	'Friday',
	'Saturday',
	'Sunday'
] as const;

export type Day = (typeof days)[number];

export type ClassCard = {
	tag: string;
	tagColor: 'green' | 'sage' | 'earth';
	title: string;
	instructor: string;
	time: string;
	spots: string;
	level: string;
};

export const scheduleByDay: Record<Day, ClassCard[]> = {
	Monday: [
		{
			tag: 'Vinyasa',
			tagColor: 'green',
			title: 'Morning Vinyasa',
			instructor: 'Maya Chen',
			time: '07:00 · 60min',
			spots: '4 spots left',
			level: 'All'
		},
		{
			tag: 'Flow',
			tagColor: 'sage',
			title: 'Midday Flow',
			instructor: 'Lucas Ramos',
			time: '12:00 · 45min',
			spots: '8 spots left',
			level: 'Beginner'
		},
		{
			tag: 'Yin',
			tagColor: 'earth',
			title: 'Yin & Restore',
			instructor: 'Sarah Okafor',
			time: '18:30 · 75min',
			spots: '10 spots left',
			level: 'All'
		}
	],
	Tuesday: [
		{
			tag: 'Hatha',
			tagColor: 'green',
			title: 'Gentle Hatha',
			instructor: 'Amara Diallo',
			time: '08:30 · 60min',
			spots: '6 spots left',
			level: 'Beginner'
		},
		{
			tag: 'Power',
			tagColor: 'sage',
			title: 'Power Flow',
			instructor: 'Lucas Ramos',
			time: '17:00 · 50min',
			spots: '3 spots left',
			level: 'Advanced'
		}
	],
	Wednesday: [
		{
			tag: 'Vinyasa',
			tagColor: 'green',
			title: 'Sunrise Vinyasa',
			instructor: 'Maya Chen',
			time: '06:30 · 60min',
			spots: '5 spots left',
			level: 'All'
		},
		{
			tag: 'Yin',
			tagColor: 'earth',
			title: 'Evening Yin',
			instructor: 'Sarah Okafor',
			time: '19:00 · 75min',
			spots: '12 spots left',
			level: 'All'
		}
	],
	Thursday: [
		{
			tag: 'Ashtanga',
			tagColor: 'green',
			title: 'Ashtanga Primary',
			instructor: 'Kenji Mori',
			time: '07:00 · 90min',
			spots: '2 spots left',
			level: 'Advanced'
		},
		{
			tag: 'Flow',
			tagColor: 'sage',
			title: 'Lunch Flow',
			instructor: 'Lucas Ramos',
			time: '12:30 · 45min',
			spots: '7 spots left',
			level: 'All'
		}
	],
	Friday: [
		{
			tag: 'Vinyasa',
			tagColor: 'green',
			title: 'Friday Flow',
			instructor: 'Maya Chen',
			time: '18:00 · 60min',
			spots: '9 spots left',
			level: 'All'
		}
	],
	Saturday: [
		{
			tag: 'Hatha',
			tagColor: 'green',
			title: 'Weekend Hatha',
			instructor: 'Amara Diallo',
			time: '09:00 · 75min',
			spots: '10 spots left',
			level: 'Beginner'
		},
		{
			tag: 'Power',
			tagColor: 'sage',
			title: 'Saturday Power',
			instructor: 'Kenji Mori',
			time: '11:00 · 60min',
			spots: '4 spots left',
			level: 'Advanced'
		}
	],
	Sunday: [
		{
			tag: 'Yin',
			tagColor: 'earth',
			title: 'Sunday Restore',
			instructor: 'Sarah Okafor',
			time: '10:00 · 90min',
			spots: '8 spots left',
			level: 'All'
		}
	]
};

export type PricingPlan = {
	name: string;
	description: string;
	price: string;
	period: string;
	features: string[];
	cta: string;
	featured?: boolean;
};

export const monthlyPlans: PricingPlan[] = [
	{
		name: 'Drop-In',
		description: 'Attend individual classes with no commitment.',
		price: '€25',
		period: '/ class',
		features: ['Access to any single class', 'Mat rental included', 'Digital class notes'],
		cta: 'Book a Class'
	},
	{
		name: 'Unlimited',
		description: 'Unlimited classes and full studio access.',
		price: '€120',
		period: '/ month',
		features: [
			'Unlimited classes',
			'Priority booking',
			'Guest pass (1/month)',
			'Workshop discounts'
		],
		cta: 'Start Membership',
		featured: true
	},
	{
		name: 'Studio Pass',
		description: 'Up to 8 classes per month at your pace.',
		price: '€85',
		period: '/ month',
		features: ['8 classes / month', 'Rollover up to 2 classes', 'Mat rental included'],
		cta: 'Get Started'
	}
];

export const annualPlans: PricingPlan[] = [
	{
		name: 'Drop-In',
		description: 'Attend individual classes with no commitment.',
		price: '€22',
		period: '/ class',
		features: ['Access to any single class', 'Mat rental included', 'Digital class notes'],
		cta: 'Book a Class'
	},
	{
		name: 'Unlimited',
		description: 'Unlimited classes and full studio access.',
		price: '€96',
		period: '/ month',
		features: [
			'Unlimited classes',
			'Priority booking',
			'Guest pass (1/month)',
			'Workshop discounts'
		],
		cta: 'Start Membership',
		featured: true
	},
	{
		name: 'Studio Pass',
		description: 'Up to 8 classes per month at your pace.',
		price: '€68',
		period: '/ month',
		features: ['8 classes / month', 'Rollover up to 2 classes', 'Mat rental included'],
		cta: 'Get Started'
	}
];

export const stats = [
	{ value: '12+', label: 'Classes per week' },
	{ value: '3', label: 'Expert instructors' },
	{ value: '100+', label: 'Active members' }
] as const;

export const instructors = [
	{
		name: 'Maya Chen',
		role: 'Lead Instructor · Vinyasa & Hatha',
		image:
			'https://www.figma.com/api/mcp/asset/59d2556e-efa8-4ee1-95ac-25c5ec2e01a3'
	},
	{
		name: 'Lucas Ramos',
		role: 'Flow & Power Vinyasa',
		image:
			'https://www.figma.com/api/mcp/asset/235030d5-2671-4483-8e1b-3e918dd1f3c9'
	},
	{
		name: 'Sarah Okafor',
		role: 'Yin & Restorative Specialist',
		image:
			'https://www.figma.com/api/mcp/asset/5789d1a7-e492-4b1d-94fe-517b569deb35'
	},
	{
		name: 'Kenji Mori',
		role: 'Ashtanga & Advanced Practice',
		image:
			'https://www.figma.com/api/mcp/asset/d826d2ac-f0ec-47b2-9fa4-b970887d39b6'
	},
	{
		name: 'Amara Diallo',
		role: 'Hatha & Beginner Programs',
		image: null
	}
] as const;

export const philosophyImage =
	'https://www.figma.com/api/mcp/asset/cf69a371-ea65-4cd6-b51c-a7cd9c16bd94';
