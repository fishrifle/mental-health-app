import { Resource } from '@/types';

export const RESOURCES: Resource[] = [
  // ============ UNDERSTANDING MENTAL HEALTH ============

  // From PDF: Part 1 - What is Mental Illness
  {
    id: 'what-is-mental-illness',
    title: 'What is Mental Illness?',
    category: 'understanding',
    content: `Mental illnesses are health conditions involving changes in emotion, thinking, or behavior (or a combination of these). Mental illnesses can be associated with distress and/or problems functioning in social, work, or family activities.

Mental illness is a medical problem, just like heart disease or diabetes. It is nothing to be ashamed of.

KEY POINTS:
- Mental illness does not discriminate; it can affect anyone regardless of age, gender, geography, income, social status, race, ethnicity, religion/spirituality, sexual orientation, background, or other aspect of cultural identity
- Mental illnesses take many forms - some are mild and only interfere in limited ways with daily life (such as some phobias), while others are so severe that a person may need care in a hospital
- Mental illness is treatable - the vast majority of individuals with mental illness continue to function in their daily lives`,
  },

  // From PDF: Part 2 - Prevalence & Statistics
  {
    id: 'prevalence-statistics',
    title: 'How Common is Mental Illness?',
    category: 'understanding',
    content: `Mental illness is very common - more common than cancer, diabetes, or heart disease.

PREVALENCE:
- 1 in 5 American adults experiences a mental health condition in any given year
- 1 in 6 young people experience a major depressive episode
- 1 in 20 Americans lives with a serious mental illness (schizophrenia, bipolar disorder, major depression)
- 1 in 6 adults has a substance use disorder
- In 2021, nearly 1.1 billion people worldwide were living with a mental disorder

AGE OF ONSET:
- Half of all chronic mental illness begins by age 14
- Three-fourths of all mental illness begins by age 24

GLOBAL STATISTICS (2021):
- 359 million people living with anxiety disorders
- 280 million people living with depression
- 37 million people experiencing bipolar disorder
- 23 million people affected by schizophrenia (1 in 345 people)`,
  },

  // From PDF: Part 3 - Causes
  {
    id: 'causes-overview',
    title: 'What Causes Mental Illness?',
    category: 'understanding',
    content: `Although the exact origin of most mental illnesses isn't known, research shows they often come from a complex mix of factors:

- Biological factors
- Genetic factors
- Psychological factors
- Socioeconomic factors
- Environmental factors

The development of mental illness is rarely if ever caused by a single factor.

GENETIC FACTORS:
- Some mental disorders run in families
- Having a close relative with a mental disorder could mean you are at higher risk
- However, having a genetic predisposition does NOT mean you will definitely develop that disorder
- Experts believe some mental illnesses are linked to abnormalities in many genes, not just one
- The ways genes interact with environment are different for every person (even identical twins raised in the same home)

Disorders with strong genetic components include schizophrenia, bipolar disorder, and depression.`,
  },

  // From PDF: Part 3B - Diathesis-Stress Model
  {
    id: 'why-some-not-others',
    title: 'Why Do Some People Get Mental Illness and Others Don\'t?',
    category: 'understanding',
    content: `THE DIATHESIS-STRESS MODEL

This model explains why two people can experience the same stressors but only one develops mental illness.

KEY PRINCIPLE: The detrimental effects of adverse environmental influences only lead to mental illness when combined with an inherent vulnerability of the individual.

IN SIMPLE TERMS:
- Some individuals are more vulnerable to adverse environmental influences as a function of their specific biological and psychological make-up
- In the absence of such adversity, these inherent vulnerabilities are not sufficient to lead to mental illness
- However, some environmental exposures might be strong enough to trigger mental illness regardless of genetic makeup

THE PTSD EXAMPLE:
To develop PTSD, someone must:
1. Experience a trauma (directly or vicariously), AND
2. Be biologically/genetically predisposed to developing PTSD

Statistics show that with most types of trauma, 30-50% of individuals develop PTSD. This suggests that genetic vulnerability plays a role. However, as trauma becomes more severe (kidnapping, torture, sexual abuse), the prevalence rate can rise to nearly 100%.`,
  },

  // From PDF: Part 3C - Environmental Factors
  {
    id: 'environmental-factors',
    title: 'Environmental & Life Risk Factors',
    category: 'understanding',
    content: `STRESSFUL LIFE EVENTS:
- Very stressful life events or situations can trigger mental illness or make existing mental illness worse
- Triggers are different for different people, depending on experiences and past trauma
- What triggers one person might not affect someone else
- Triggers are more likely to start or worsen mental illness if you're already predisposed

POVERTY AS A RISK FACTOR:
Poverty is a predisposing factor for several psychiatric disorders including psychoses, mood disorders, suicide, and substance abuse.

Mechanisms include:
- Social insecurity
- Unemployment
- Social discrimination
- Illiteracy and poor education
- Malnutrition
- Lack of access to clean water
- Polluted living environments
- Inadequate housing
- Higher incidence of accidents

OTHER ENVIRONMENTAL RISK FACTORS:
- Childhood trauma or abuse
- Social isolation
- Chronic stress
- Substance use
- Exposure to violence
- Major life changes
- Physical illness or injury`,
  },

  // From PDF: Part 4 - Types of Mental Disorders
  {
    id: 'types-anxiety',
    title: 'Anxiety Disorders',
    category: 'understanding',
    content: `ANXIETY DISORDERS

Prevalence: 359 million people worldwide (2021), including 72 million children/adolescents

Characterized by excessive fear and worry and related behavioral disturbances.

TYPES INCLUDE:

Generalized Anxiety Disorder (GAD):
Persistent and excessive worry about various aspects of daily life

Panic Disorder:
Recurrent unexpected panic attacks - sudden periods of intense fear

Social Anxiety Disorder:
Intense fear of social situations where one might be judged

Separation Anxiety Disorder:
Excessive fear or anxiety about separation from attachment figures

Specific Phobias:
Intense fear of specific objects or situations (heights, spiders, flying, etc.)`,
  },

  {
    id: 'types-mood',
    title: 'Mood Disorders (Depression & Bipolar)',
    category: 'understanding',
    content: `DEPRESSION

Prevalence: 280 million people worldwide (including 23 million children/adolescents)

Different from usual mood fluctuations. During a depressive episode, the person experiences:
- Depressed mood (sad, irritable, empty) or loss of pleasure/interest
- For most of the day, nearly every day
- For at least two weeks

BIPOLAR DISORDER

Prevalence: 37 million people worldwide

- Causes dramatic shifts in mood, energy, and ability to think clearly
- Experience extreme highs (mania) and lows (depression)
- Mania may include elevated mood, increased energy, reduced need for sleep, racing thoughts

CYCLOTHYMIC DISORDER

Milder form involving mood swings between mild depression and hypomania (less severe mania).`,
  },

  {
    id: 'types-psychotic',
    title: 'Schizophrenia & Psychotic Disorders',
    category: 'understanding',
    content: `SCHIZOPHRENIA

Prevalence: 23 million people (1 in 345 worldwide)

A complex psychotic disorder characterized by:
- Disruptions to thinking and emotions
- Distorted perception of reality

SYMPTOMS MAY INCLUDE:
- Hallucinations (seeing or hearing things that aren't there)
- Delusions (false beliefs held despite evidence)
- Thought disorder (disorganized thinking)
- Social withdrawal
- Lack of motivation
- Impaired thinking and memory

Schizophrenia is highly treatable. With proper medication and support, many people with schizophrenia lead fulfilling lives.`,
  },

  {
    id: 'types-trauma',
    title: 'PTSD & Trauma-Related Disorders',
    category: 'understanding',
    content: `POST-TRAUMATIC STRESS DISORDER (PTSD)

Develops following exposure to extremely threatening or horrific events.

CHARACTERIZED BY:
1. Re-experiencing the traumatic event (intrusive memories, flashbacks, nightmares)
2. Avoidance of thoughts and memories of the event(s)
3. Persistent perceptions of heightened current threat

Symptoms persist for at least several weeks and cause significant impairment in functioning.

NOT EVERYONE WHO EXPERIENCES TRAUMA DEVELOPS PTSD:
- With most types of trauma, 30-50% of individuals develop PTSD
- This depends on genetic vulnerability and the severity of the trauma
- As trauma becomes more severe, the prevalence rate increases

Treatment options include trauma-focused therapy, EMDR, and medication.`,
  },

  {
    id: 'types-other',
    title: 'Other Mental Disorders',
    category: 'understanding',
    content: `OBSESSIVE-COMPULSIVE DISORDER (OCD)
- Persistent, intrusive thoughts (obsessions)
- Repetitive behaviors (compulsions) performed in response to those thoughts

PERSONALITY DISORDERS
- Extreme and inflexible personality traits
- Distressing to the person and/or cause problems in work, school, or social relationships

EATING DISORDERS
- Anorexia nervosa
- Bulimia nervosa
- Binge eating disorder

NEURODEVELOPMENTAL DISORDERS
- Autism spectrum disorder
- ADHD (Attention-Deficit/Hyperactivity Disorder)
- Intellectual disability

There are more than 200 types of mental health disorders. The DSM (Diagnostic and Statistical Manual) includes over 450 distinct definitions.`,
  },

  // From PDF: Part 5 - Early Warning Signs
  {
    id: 'warning-signs',
    title: 'Early Warning Signs',
    category: 'understanding',
    content: `Learning about early warning signs and taking action can help ensure prompt treatment.

EARLY INTERVENTION CAN:
- Reduce the effect on quality of life
- Reduce the severity of illness
- Possibly delay or prevent a major mental illness altogether

EMOTIONAL CHANGES:
- Rapid or dramatic shifts in emotions
- Depressed feelings
- Greater irritability
- Feeling sad, empty, or hopeless

BEHAVIORAL CHANGES:
- Dramatic sleep changes (sleeping too much or too little)
- Appetite changes
- Decline in personal care (difficulty bathing)
- Social withdrawal
- Loss of interest in activities previously enjoyed

PHYSICAL SYMPTOMS:
- Difficulty managing pain (stomach aches, headaches)
- Unexplained physical ailments

FUNCTIONAL DECLINE:
- Unusual drop in functioning at school
- Decline in work performance
- Reduced social activities

COGNITIVE CHANGES:
- Difficulty concentrating
- Confused thinking
- Problems with memory`,
  },

  // From PDF: Part 8 - Myths vs Facts
  {
    id: 'myths-violence',
    title: 'Myth: People with Mental Illness are Violent',
    category: 'understanding',
    content: `MYTH: People with mental illness are violent and dangerous.

FACT:
- Only 3-5% of violent acts can be attributed to individuals living with a serious mental illness
- People with severe mental illnesses are actually over 10 TIMES MORE LIKELY to be VICTIMS of violent crime than the general population

The media often portrays people with mental illness as dangerous, but the reality is quite different. Most people with mental illness are not violent, and most violent acts are not committed by people with mental illness.`,
  },

  {
    id: 'myths-children',
    title: 'Myth: Children Don\'t Get Mental Illness',
    category: 'understanding',
    content: `MYTH: Children don't experience mental health problems.

FACT:
- Even very young children may show early warning signs of mental health concerns
- These conditions are often clinically diagnosable
- Half of all mental health disorders show first signs before age 14
- Three-quarters begin before age 24

Children can experience anxiety, depression, ADHD, and other mental health conditions. Early identification and treatment are crucial for their development and well-being.`,
  },

  {
    id: 'myths-weakness',
    title: 'Myth: Mental Illness is a Sign of Weakness',
    category: 'understanding',
    content: `MYTH: Mental illness is a sign of weakness or a character flaw.

FACT:
- Mental illness is a medical condition, not a choice or character defect
- It results from a complex interaction of genetic, biological, environmental, and psychological factors
- Anyone can develop a mental illness regardless of their strength of character

You wouldn't blame someone for having diabetes or heart disease. Mental illness deserves the same understanding.`,
  },

  {
    id: 'myths-productivity',
    title: 'Myth: People with Mental Illness Can\'t Work',
    category: 'understanding',
    content: `MYTH: People with mental illness can't hold a job or be productive.

FACT:
- People with mental health problems are just as productive as other employees
- Employers who hire people with mental health problems report:
  - Good attendance and punctuality
  - Strong motivation
  - Good work quality
  - Job tenure on par with or greater than other employees

Many successful leaders, artists, scientists, and professionals live with mental health conditions.`,
  },

  {
    id: 'myths-recovery',
    title: 'Myth: People Never Recover from Mental Illness',
    category: 'understanding',
    content: `MYTH: People with mental illness never get better.

FACT:
- Studies show that people with mental health disorders get better, and many recover completely
- With the right treatment and support, most people with mental illness lead fulfilling, productive lives

Recovery is possible. Treatment works. Hope is real.`,
  },

  {
    id: 'myths-suicide',
    title: 'Myth: Asking About Suicide Plants the Idea',
    category: 'understanding',
    content: `MYTH: Asking about suicide will plant the idea in someone's head.

FACT:
- Research shows that asking about suicide does NOT increase risk
- It can actually help by opening dialogue and connecting people to help

If you're worried about someone, it's okay to ask directly: "Are you thinking about suicide?" This shows you care and opens the door for them to get help.`,
  },

  // ============ COPING STRATEGIES ============

  // From PDF: Part 6 - Treatment Options
  {
    id: 'treatment-therapy',
    title: 'Psychotherapy (Talk Therapy)',
    category: 'coping',
    content: `PSYCHOTHERAPY (TALK THERAPY)

Therapeutic treatment provided by a trained mental health professional that explores thoughts, feelings, and behaviors.

TYPES INCLUDE:

COGNITIVE BEHAVIORAL THERAPY (CBT):
- Focuses on changing negative thought patterns
- Helps identify and challenge distorted thinking
- Develops healthier behavioral responses

EXPOSURE THERAPY:
- Gradually exposes person to feared situations
- Helps reduce anxiety over time

DIALECTICAL BEHAVIOR THERAPY (DBT):
- Combines CBT with mindfulness
- Particularly effective for emotion regulation
- Teaches distress tolerance skills

RECOMMENDATION: Therapy is often recommended as a first-line treatment, with medications added for moderate to severe cases or when therapy alone has failed.`,
  },

  {
    id: 'treatment-medication',
    title: 'Medication Options',
    category: 'coping',
    content: `MEDICATION

Medication does not cure mental illness but may help manage symptoms.

TYPES INCLUDE:

ANTIDEPRESSANTS:
- For depression and anxiety
- Examples: SSRIs, SNRIs, tricyclics

ANTIPSYCHOTICS:
- For schizophrenia and bipolar disorder
- Help manage hallucinations and delusions

MOOD STABILIZERS:
- For bipolar disorder
- Help prevent mood swings

ANTI-ANXIETY MEDICATIONS:
- For anxiety disorders
- May include benzodiazepines or buspirone

MOST EFFECTIVE APPROACH:
Psychotherapy paired with medication is the most effective way to promote recovery.

Always work with a healthcare provider to find the right medication and dosage for you.`,
  },

  {
    id: 'treatment-other',
    title: 'Other Treatment Approaches',
    category: 'coping',
    content: `BRAIN STIMULATION THERAPIES

When medications and therapy aren't effective:
- Electroconvulsive therapy (ECT)
- Transcranial magnetic stimulation (TMS)

COMPLEMENTARY APPROACHES

May offer additional support alongside regular treatment:
- Yoga
- Meditation
- Acupuncture
- Exercise
- Relaxation techniques

PSYCHOSOCIAL SERVICES

- Psychiatric rehabilitation
- Housing support
- Employment assistance
- Peer support groups
- Self-help resources

Remember: Treatment works! With the right combination of approaches, most people with mental illness can manage their symptoms and lead fulfilling lives.`,
  },

  {
    id: 'cbt-techniques',
    title: 'CBT Techniques You Can Practice',
    category: 'coping',
    content: `COGNITIVE BEHAVIORAL TECHNIQUES

1. IDENTIFY NEGATIVE THOUGHTS
Notice automatic negative thoughts. Ask yourself: Is this thought based on facts or feelings?

2. CHALLENGE YOUR THOUGHTS
- What evidence supports this thought?
- What evidence contradicts it?
- What would I tell a friend thinking this?

3. REFRAME
Replace negative thoughts with more balanced ones. Instead of "I always fail," try "I've had setbacks, but I've also had successes."

4. BEHAVIORAL ACTIVATION
When feeling low, do small activities that bring joy or accomplishment. Even a 5-minute walk helps.

5. THOUGHT RECORDS
Write down:
- Situation
- Automatic thought
- Emotion
- Evidence for/against
- Balanced thought
- New emotion`,
  },

  {
    id: 'grounding-technique',
    title: '5-4-3-2-1 Grounding Technique',
    category: 'coping',
    content: `When feeling anxious or overwhelmed, use your senses to ground yourself:

5 - SEE
Name 5 things you can see around you

4 - TOUCH
Name 4 things you can physically feel

3 - HEAR
Name 3 things you can hear right now

2 - SMELL
Name 2 things you can smell

1 - TASTE
Name 1 thing you can taste

This technique brings you back to the present moment and interrupts spiraling thoughts.

Practice this regularly, even when calm, so it becomes easier to use during difficult moments.`,
  },

  {
    id: 'self-compassion',
    title: 'Self-Compassion Practice',
    category: 'coping',
    content: `Treat yourself with the same kindness you'd show a friend:

1. ACKNOWLEDGE YOUR SUFFERING
"This is a moment of difficulty" or "This is really hard right now"

2. REMEMBER COMMON HUMANITY
"Everyone struggles sometimes" or "I'm not alone in feeling this way"

3. OFFER KINDNESS
Place your hand on your heart and say: "May I be kind to myself" or "May I give myself the compassion I need"

Self-compassion is NOT:
- Self-pity
- Self-indulgence
- Making excuses

Self-compassion IS:
- Recognizing your own humanity
- Treating yourself with care
- Being understanding toward yourself when you fail`,
  },

  // From PDF: Part 7 - Recovery
  {
    id: 'supporting-recovery',
    title: 'Supporting Your Own Recovery',
    category: 'coping',
    content: `THE REALITY OF RECOVERY

- Research shows treatment for mental illness works
- With appropriate treatment, people can manage their illness, overcome challenges, and lead productive lives
- Recovery refers to the process in which people are able to live, work, learn, and participate fully in their communities

SUPPORTING YOUR OWN RECOVERY:

- Exercise regularly
- Practice relaxation and meditation
- Participate in peer support groups
- Use self-help books and resources
- Maintain social connections
- Follow treatment plans consistently
- Get enough sleep
- Eat a balanced diet
- Limit alcohol and avoid drugs
- Set realistic goals
- Break large tasks into small steps
- Spend time with supportive people`,
  },

  // ============ CRISIS RESOURCES ============

  // From PDF: Part 9 - Getting Help
  {
    id: 'crisis-hotlines',
    title: 'Crisis Hotlines',
    category: 'crisis',
    content: `IF YOU'RE IN CRISIS, PLEASE REACH OUT:

988 SUICIDE & CRISIS LIFELINE
Call or text: 988
Available 24/7
Free and confidential

CRISIS TEXT LINE
Text HOME to 741741
Available 24/7

SAMHSA NATIONAL HELPLINE
1-800-662-HELP (4357)
24-hour, free, confidential treatment referral
Text your zip code to 435748 (HELP4U)

VETERANS CRISIS LINE
Call: 988, then press 1
Text: 838255

TREVOR PROJECT (LGBTQ+ Youth)
Call: 1-866-488-7386
Text: START to 678-678

Remember: Reaching out is a sign of strength, not weakness.`,
  },

  {
    id: 'when-to-seek-help',
    title: 'When to Seek Professional Help',
    category: 'crisis',
    content: `IT'S TIME TO SEEK PROFESSIONAL HELP WHEN:

- Symptoms persist for more than two weeks
- Symptoms interfere with daily functioning
- You're using alcohol or drugs to cope
- You're having thoughts of harming yourself or others
- Family or friends express concern

THE TREATMENT GAP:

Currently:
- Only 38% of adults with diagnosable mental health problems receive treatment
- Less than 20% of children and adolescents receive needed treatment

This represents a significant opportunity to help more people access the care they need.

DON'T WAIT. Help is available. Treatment works.`,
  },

  {
    id: 'safety-plan',
    title: 'Creating a Safety Plan',
    category: 'crisis',
    content: `A safety plan helps when you're in crisis:

1. WARNING SIGNS
What thoughts, feelings, or behaviors tell you a crisis may be developing?

2. COPING STRATEGIES
What can you do on your own to feel better? (Breathing exercises, walking, music)

3. PEOPLE WHO CAN HELP DISTRACT
Friends or family you can contact for support

4. PROFESSIONAL HELP
Your therapist, doctor, or crisis line numbers

5. MAKING YOUR ENVIRONMENT SAFE
Remove or secure items that could be used for self-harm

6. REASONS FOR LIVING
What matters most to you? Who or what do you live for?

Write your plan when you're feeling stable and keep it accessible.`,
  },

  // ============ SELF-CARE ============

  {
    id: 'sleep-hygiene',
    title: 'Better Sleep for Mental Health',
    category: 'selfcare',
    content: `Quality sleep is crucial for mental health:

DO:
- Keep a consistent sleep schedule
- Create a relaxing bedtime routine
- Make your bedroom dark, quiet, and cool
- Exercise regularly (but not close to bedtime)
- Use the bed only for sleep

AVOID:
- Screens 1 hour before bed
- Caffeine after 2pm
- Large meals before bed
- Napping after 3pm
- Checking the clock at night

If you can't sleep after 20 minutes, get up and do something relaxing until you feel sleepy.

Sleep deprivation can worsen anxiety, depression, and other mental health conditions.`,
  },

  {
    id: 'exercise-mental-health',
    title: 'Movement for Mental Health',
    category: 'selfcare',
    content: `Physical activity is a powerful mood booster:

BENEFITS:
- Releases endorphins (natural mood elevators)
- Reduces stress hormones
- Improves sleep
- Boosts self-esteem
- Provides healthy distraction

GETTING STARTED:
- Start small - even 10 minutes helps
- Choose activities you enjoy
- Walking counts!
- Set realistic goals
- Be consistent rather than intense

IDEAS:
- Take a short walk outside
- Dance to your favorite song
- Stretch for 5 minutes
- Take stairs instead of elevator
- Try a YouTube workout video

Research shows exercise can be as effective as medication for mild to moderate depression.`,
  },

  {
    id: 'social-connection',
    title: 'The Power of Social Connection',
    category: 'selfcare',
    content: `Social connection is vital for mental health:

WHY IT MATTERS:
- Humans are social beings
- Isolation worsens depression and anxiety
- Connection releases oxytocin (bonding hormone)
- Sharing burdens makes them lighter

WAYS TO CONNECT:
- Text or call a friend
- Join a club or group activity
- Volunteer
- Attend community events
- Have coffee with a neighbor

QUALITY OVER QUANTITY:
You don't need many friends - a few meaningful connections matter more than many superficial ones.

If socializing feels hard, start small. Even brief interactions (chatting with a cashier) can help.`,
  },

  // From PDF: Part 10 - Key Takeaways
  {
    id: 'key-takeaways',
    title: '10 Key Takeaways About Mental Illness',
    category: 'understanding',
    content: `1. MENTAL ILLNESS IS COMMON
Affecting 1 in 5 adults - more common than cancer, diabetes, or heart disease

2. IT'S A MEDICAL CONDITION
Not a character flaw, weakness, or choice

3. CAUSES ARE COMPLEX
Involving genetics, biology, environment, and life experiences

4. NOT EVERYONE WITH RISK FACTORS DEVELOPS MENTAL ILLNESS
The gene-environment interaction explains why

5. HALF OF ALL MENTAL ILLNESS BEGINS BY AGE 14
Early intervention is crucial

6. TREATMENT WORKS
Most people recover or improve significantly with proper care

7. MULTIPLE TREATMENT OPTIONS EXIST
Therapy, medication, and combined approaches are effective

8. PEOPLE WITH MENTAL ILLNESS CAN BE PRODUCTIVE
They contribute to workplaces and communities

9. STIGMA PERSISTS BUT IS UNFOUNDED
Education and awareness help combat myths

10. HELP IS AVAILABLE
Resources exist for those who need support`,
  },
];

export const RESOURCE_CATEGORIES = [
  { id: 'understanding', label: 'Understanding Mental Health', icon: 'brain' },
  { id: 'coping', label: 'Coping & Treatment', icon: 'hand-heart' },
  { id: 'crisis', label: 'Crisis Resources', icon: 'phone-alert' },
  { id: 'selfcare', label: 'Self-Care', icon: 'heart-pulse' },
] as const;
