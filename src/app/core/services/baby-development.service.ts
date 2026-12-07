import { Injectable } from '@angular/core';

export interface BabyDevelopment {
    weekStart: number;
    weekEnd: number;
    title: string;
    description: string;
    size: string;
    milestones: string[];
}

export interface BabyGrowthInfo {
    fruit: string;
    length: string;
    weight: string;
    growthNote: string;
}

export interface BabyMilestone {
    title: string;
    description: string;
    icon: string;
}

@Injectable({
    providedIn: 'root'
})
export class BabyDevelopmentService {

    private readonly developmentData: BabyDevelopment[] = [
        {
            weekStart: 1,
            weekEnd: 4,
            title: 'Early Pregnancy',
            description: 'The earliest stages of pregnancy are beginning. The foundations of your baby’s development are forming.',
            size: 'Too early to measure',
            milestones: [
                'Fertilization and implantation occur during this early period.',
                'Early structures that support development begin forming.'
            ]
        },
        {
            weekStart: 5,
            weekEnd: 8,
            title: 'Embryonic Development',
            description: 'The early brain, spinal cord, heart and other major structures begin developing.',
            size: 'A few millimeters to around 1.5 cm',
            milestones: [
                'Early heart development begins.',
                'Arm and leg buds start appearing.',
                'Major organs begin their early development.'
            ]
        },
        {
            weekStart: 9,
            weekEnd: 12,
            title: 'Early Baby Development',
            description: 'Your baby is growing rapidly. Facial features are becoming more defined, and arms and legs are developing.',
            size: 'Around 5–6 cm by week 12',
            milestones: [
                'Fingers and toes become more distinct.',
                'Facial features become more defined.',
                'Major organs continue developing.'
            ]
        },
        {
            weekStart: 13,
            weekEnd: 16,
            title: 'Growing and Developing',
            description: 'Your baby continues growing. Bones become stronger and body proportions gradually change.',
            size: 'Around 11–12 cm by week 16',
            milestones: [
                'Skeletal development continues.',
                'Facial features become clearer.',
                'Movements become more coordinated.'
            ]
        },
        {
            weekStart: 17,
            weekEnd: 20,
            title: 'Active Baby',
            description: 'Your baby is moving more, and sensory development continues. Some mothers may begin noticing movements.',
            size: 'Around 16 cm by week 20',
            milestones: [
                'Movements become more noticeable.',
                'Hearing development progresses.',
                'A protective coating begins covering the skin.'
            ]
        },
        {
            weekStart: 21,
            weekEnd: 24,
            title: 'Growing Stronger',
            description: 'Your baby continues gaining weight. The lungs and other organs keep developing.',
            size: 'Around 30 cm by week 24',
            milestones: [
                'Lung development continues.',
                'The skin and body continue maturing.',
                'Responses to sounds may develop.'
            ]
        },
        {
            weekStart: 25,
            weekEnd: 28,
            title: 'Baby Becoming More Active',
            description: 'Brain development progresses and your baby continues growing and responding to the surroundings.',
            size: 'Around 37 cm by week 28',
            milestones: [
                'Brain development becomes more complex.',
                'Eyes begin opening.',
                'Sleep and activity patterns develop.'
            ]
        },
        {
            weekStart: 29,
            weekEnd: 32,
            title: 'Third Trimester Growth',
            description: 'Your baby gains weight and continues important brain, lung and organ development.',
            size: 'Around 42 cm by week 32',
            milestones: [
                'Fat stores increase.',
                'Bones continue developing.',
                'Brain and lungs continue maturing.'
            ]
        },
        {
            weekStart: 33,
            weekEnd: 36,
            title: 'Getting Ready',
            description: 'Your baby is gaining weight and preparing for life outside the womb.',
            size: 'Around 47 cm by week 36',
            milestones: [
                'Continued weight gain.',
                'Lung development progresses.',
                'Many babies move toward a head-down position.'
            ]
        },
        {
            weekStart: 37,
            weekEnd: 40,
            title: 'Almost Time to Meet',
            description: 'Your baby is approaching the due date. Continue attending antenatal appointments and follow your healthcare provider’s advice.',
            size: 'Around 48–51 cm near birth',
            milestones: [
                'Continued growth and development.',
                'The body prepares for life after birth.',
                'Birth may happen around the estimated due date.'
            ]
        }
    ];

    getDevelopment(week: number): BabyDevelopment | null {
        if (!Number.isInteger(week) || week < 1 || week > 40) {
            return null;
        }

        return this.developmentData.find(
            item => week >= item.weekStart && week <= item.weekEnd
        ) ?? null;
    }

    getAllDevelopment(): BabyDevelopment[] {
        return this.developmentData;
    }
    getGrowthInfo(week: number): BabyGrowthInfo | null {

        const growthData: Record<number, BabyGrowthInfo> = {
            9: {
                fruit: 'Small strawberry 🍓',
                length: 'Around 2.2 cm',
                weight: 'Around 2 g',
                growthNote: 'The face is forming, and the hands, feet and tiny toes are developing.'
            },
            10: {
                fruit: 'Small strawberry 🍓',
                length: 'Around 3.1 cm',
                weight: 'Around 4 g',
                growthNote: 'The elbows can bend, and the fingers and toes are becoming more distinct.'
            },
            11: {
                fruit: 'Fig',
                length: 'Around 4.1 cm',
                weight: 'Around 7 g',
                growthNote: 'The body is growing, and early facial features are becoming more defined.'
            },
            12: {
                fruit: 'Plum 🍑',
                length: 'Around 5.4 cm',
                weight: 'Around 14 g',
                growthNote: 'The internal organs and muscles have developed further, and the skeleton is beginning to harden.'
            },
            13: {
                fruit: 'Peapod',
                length: 'Around 7.4 cm',
                weight: 'Around 23 g',
                growthNote: 'Your baby continues growing, and small movements are developing.'
            },
            14: {
                fruit: 'Peach 🍑',
                length: 'Around 8.7 cm',
                weight: 'Around 43 g',
                growthNote: 'Facial features and body proportions continue developing.'
            },
            15: {
                fruit: 'Apple 🍎',
                length: 'Around 10.1 cm',
                weight: 'Around 70 g',
                growthNote: 'Bones and muscles continue developing.'
            },
            16: {
                fruit: 'Avocado 🥑',
                length: 'Around 11.6 cm',
                weight: 'Around 100 g',
                growthNote: 'Your baby is growing and becoming more active.'
            }
        };

        if (week >= 9 && week <= 16) {
            return growthData[week];
        }

        if (week >= 17 && week <= 20) {
            return {
                fruit: 'Fruit-sized comparison varies',
                length: 'Growth varies by week',
                weight: 'Growth varies by week',
                growthNote: 'Your baby continues growing, and movements and sensory development progress.'
            };
        }

        if (week >= 21 && week <= 40) {
            return {
                fruit: 'Size comparison varies',
                length: 'Growth varies by week',
                weight: 'Growth varies by week',
                growthNote: 'Your baby continues gaining weight and developing. Your antenatal team can assess growth when needed.'
            };
        }

        return null;
    }

    getImportantMilestones(week: number): BabyMilestone[] {
        if (week <= 4) {
            return [
                {
                    title: 'Early development begins',
                    description: 'The fertilised egg develops and attaches to the uterus. Early structures begin forming.',
                    icon: '🌱'
                }
            ];
        }

        if (week <= 8) {
            return [
                {
                    title: 'Brain and heart development',
                    description: 'The brain, spinal cord and heart begin developing. The heart starts beating during this early period.',
                    icon: '❤️'
                },
                {
                    title: 'Arms and legs begin forming',
                    description: 'Small limb buds develop and gradually become arms, legs, hands and feet.',
                    icon: '🦶'
                },
                {
                    title: 'Major organs begin forming',
                    description: 'Important organs and body structures start developing.',
                    icon: '🧠'
                }
            ];
        }

        if (week <= 12) {
            return [
                {
                    title: 'Facial features develop',
                    description: 'The eyes, ears and facial features become more distinct.',
                    icon: '👶'
                },
                {
                    title: 'Fingers and toes develop',
                    description: 'The fingers and toes become more clearly separated.',
                    icon: '🤲'
                },
                {
                    title: 'Tiny movements begin',
                    description: 'Your baby may move, although these movements are usually too small for you to feel.',
                    icon: '✨'
                }
            ];
        }

        if (week <= 16) {
            return [
                {
                    title: 'Body movements improve',
                    description: 'Your baby can move arms, legs and joints more actively.',
                    icon: '🤸'
                },
                {
                    title: 'Thumb sucking',
                    description: 'Your baby may begin practising sucking movements.',
                    icon: '👍'
                },
                {
                    title: 'Fine body hair develops',
                    description: 'A soft, fine hair called lanugo may begin appearing on the body.',
                    icon: '🌿'
                }
            ];
        }

        if (week <= 20) {
            return [
                {
                    title: 'Movements may become noticeable',
                    description: 'Some mothers begin feeling gentle movements, often described as flutters or bubbles.',
                    icon: '🦋'
                },
                {
                    title: 'Hearing develops',
                    description: 'Your baby begins responding to sounds as hearing develops.',
                    icon: '👂'
                },
                {
                    title: 'Eyebrows and eyelashes grow',
                    description: 'Fine facial hair continues developing.',
                    icon: '👀'
                }
            ];
        }

        if (week <= 24) {
            return [
                {
                    title: 'Hearing becomes more developed',
                    description: 'Your baby can hear sounds from inside and outside your body.',
                    icon: '🎵'
                },
                {
                    title: 'Brain develops rapidly',
                    description: 'The brain and nervous system continue developing.',
                    icon: '🧠'
                },
                {
                    title: 'Daily movements',
                    description: 'You should become familiar with your baby’s usual movement pattern. Contact your maternity team if movements decrease or change.',
                    icon: '💗'
                }
            ];
        }

        if (week <= 28) {
            return [
                {
                    title: 'Eyes respond to light',
                    description: 'The eyes and visual system continue developing and may respond to light.',
                    icon: '👁️'
                },
                {
                    title: 'Lung development continues',
                    description: 'The lungs continue developing in preparation for breathing after birth.',
                    icon: '🫁'
                },
                {
                    title: 'Brain growth',
                    description: 'The brain continues growing and becoming more complex.',
                    icon: '🧠'
                }
            ];
        }

        if (week <= 32) {
            return [
                {
                    title: 'Rapid weight gain',
                    description: 'Your baby continues gaining weight and storing body fat.',
                    icon: '⚖️'
                },
                {
                    title: 'Breathing movements',
                    description: 'Your baby practises breathing-like movements inside the womb.',
                    icon: '🫁'
                },
                {
                    title: 'Brain development',
                    description: 'The brain and nervous system continue maturing.',
                    icon: '🧠'
                }
            ];
        }

        return [
            {
                title: 'Final growth and development',
                description: 'Your baby continues gaining weight and preparing for birth.',
                icon: '👶'
            },
            {
                title: 'Lungs continue maturing',
                description: 'The lungs continue preparing for breathing after birth.',
                icon: '🫁'
            },
            {
                title: 'Getting ready for birth',
                description: 'Your baby may move into a head-down position, although timing varies.',
                icon: '🤱'
            }
        ];
    }

}
