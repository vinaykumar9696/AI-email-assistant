import { EmailItem } from '../types';

export const INITIAL_MOCK_EMAILS: EmailItem[] = [
  {
    id: 'email-1',
    senderName: 'Sarah Jenkins',
    senderEmail: 's.jenkins@apextech.io',
    recipient: 'me@acme.org',
    subject: 'URGENT: Production API Gateway Outage - Immediate Client Impact',
    snippet: 'We are experiencing critical API timeouts across Europe servers affecting 15k active enterprise users. Need root cause review by 3 PM EST.',
    body: `Hi Team,

We are experiencing a critical production outage on our European API Gateway cluster (node-eu-04). Response latency has spiked to over 12 seconds, resulting in HTTP 504 errors for approximately 15,000 active enterprise users.

Our SLA guarantees 99.99% uptime, and client escalation calls are already queuing up with the Account Executives.

Action items needed immediately:
1. Roll back the latest deployment (v2.14.0) on the EU cluster before 1:30 PM EST.
2. Conduct a root cause post-mortem and send a preliminary incident report to leadership by 3:00 PM EST today.
3. Schedule an emergency technical sync for tomorrow morning at 9:00 AM EST with the DevOps team.

Please confirm receipt and reply with your immediate status.

Best regards,
Sarah Jenkins
Lead Infrastructure Engineer | ApexTech`,
    timestamp: '2026-08-07T14:15:00Z',
    category: 'Work',
    isRead: false,
    isStarred: true,
    isArchived: false,
    analysis: {
      summary: {
        tldr: 'Critical production outage on European API Gateway (v2.14.0 release) causing 504 errors for 15k users.',
        keyPoints: [
          'Latency spiked above 12s on node-eu-04 causing SLA breaches.',
          'Immediate rollback of v2.14.0 required by 1:30 PM EST.',
          'Preliminary incident report due by 3:00 PM EST today.',
          'DevOps emergency sync tomorrow at 9:00 AM EST.'
        ],
        executiveSummary: 'ApexTech Lead Engineer Sarah Jenkins reported an urgent outage on EU API Gateway node-eu-04 affecting 15,000 users. Immediate rollback of deployment v2.14.0 is required along with a post-mortem report today by 3:00 PM EST and an emergency meeting tomorrow.'
      },
      priority: {
        level: 'High',
        urgencyScore: 98,
        reasoning: 'Active production outage with SLA violation impact, strict hard deadlines today (1:30 PM & 3:00 PM EST), and executive visibility.',
        flags: ['URGENT Title', 'Production Outage', 'Tight Deadlines Today', 'Client Impact']
      },
      tasksAndDeadlines: [
        {
          id: 't-1',
          title: 'Roll back deployment v2.14.0 on EU cluster',
          assignee: 'DevOps Team',
          dueDate: '2026-08-07 13:30 EST',
          urgency: 'High',
          completed: false
        },
        {
          id: 't-2',
          title: 'Send preliminary incident report to leadership',
          assignee: 'Me / On-Call Lead',
          dueDate: '2026-08-07 15:00 EST',
          urgency: 'High',
          completed: false
        }
      ],
      meetingEvents: [
        {
          title: 'Emergency DevOps Incident Sync',
          date: '2026-08-08',
          time: '09:00 AM EST',
          duration: '30 mins',
          locationOrLink: 'https://meet.apextech.io/devops-sync',
          attendees: ['s.jenkins@apextech.io', 'devops@apextech.io']
        }
      ],
      security: {
        isSpamOrPhishing: false,
        riskScore: 5,
        riskLevel: 'Safe',
        warningFlags: [],
        analysisDetails: 'Legitimate internal technical communication from known corporate domain (@apextech.io) with valid signature.'
      },
      sentiment: {
        emotionalTone: 'Urgent & Stressed',
        score: -0.6,
        keyPhrases: ['critical production outage', 'SLA guarantees', 'client escalation calls'],
        communicationAdvice: 'Respond immediately with brief confirmation of rollback initiation to de-escalate tension.'
      },
      smartReplies: [
        {
          id: 'sr-1',
          label: 'Acknowledge & Rollback Initiated',
          tone: 'Professional',
          content: 'Hi Sarah, received. I am initiating the rollback of v2.14.0 on the EU cluster right now. Will update you as soon as traffic stabilizes and prepare the incident report draft.'
        },
        {
          id: 'sr-2',
          label: 'Request Log Access / Clarification',
          tone: 'Request Info',
          content: 'Hi Sarah, got it. Could you confirm if node-eu-04 is the only affected node? I am pulling the APM logs now and will start the rollback shortly.'
        },
        {
          id: 'sr-3',
          label: 'Brief Direct Ack',
          tone: 'Direct',
          content: 'Received. On it. Rollback in progress, status update coming by 1:15 PM EST.'
        }
      ],
      followUpReminder: {
        recommended: true,
        timeframe: 'In 2 hours',
        suggestedDate: '2026-08-07 16:00 EST',
        reason: 'Verify incident report was dispatched and EU Gateway metrics restored to normal baseline.'
      },
      language: {
        detectedLanguage: 'English',
        isEnglish: true
      },
      analyzedAt: new Date().toISOString()
    }
  },
  {
    id: 'email-2',
    senderName: 'IT Security Service Desk',
    senderEmail: 'security-alert@update-auth-acme-portal.com',
    recipient: 'me@acme.org',
    subject: 'SECURITY NOTICE: Immediate Password Reset Required & Wire Authorization',
    snippet: 'Unusual sign-in attempt detected from IP 185.220.101.4. Your account will be suspended within 2 hours unless verified.',
    body: `Dear Valued Employee,

Our security system flagged an unauthorized login attempt to your Microsoft 365 Account from Moscow, Russia (IP: 185.220.101.4) at 02:14 AM.

To prevent permanent mailbox suspension and protect company funds, you MUST verify your credentials immediately by clicking the secure portal link below:

http://update-auth-acme-portal.com/login?user=me@acme.org

Additionally, per Finance Protocol #902, please confirm authorization for pending vendor wire transfer #88392 ($14,500 USD) by clicking "Approve Wire" inside the portal.

Failure to verify within 120 minutes will lock your domain access permanently.

Sincerely,
Acme Security Helpdesk`,
    timestamp: '2026-08-07T11:42:00Z',
    category: 'Security',
    isRead: false,
    isStarred: false,
    isArchived: false,
    analysis: {
      summary: {
        tldr: 'SUSPICIOUS PHISHING ALERT: Fake IT security warning requesting password verification and $14.5k wire approval.',
        keyPoints: [
          'Sender domain (@update-auth-acme-portal.com) is NOT official company domain.',
          'Contains high-pressure countdown threat (account suspended in 2 hours).',
          'Asks for urgent wire transfer authorization ($14,500).',
          'Unsecure HTTP external phishing link.'
        ],
        executiveSummary: 'High-risk malicious email impersonating internal Security Helpdesk. Uses scare tactics (suspension threat), domain spoofing, and unauthorized financial wire request. DO NOT CLICK LINKS.'
      },
      priority: {
        level: 'High',
        urgencyScore: 90,
        reasoning: 'Critical security risk requiring immediate quarantine/flagging to prevent user credential theft or financial loss.',
        flags: ['Phishing Attack', 'Domain Spoofing', 'Financial Fraud Attempt', 'Urgent Scare Tactics']
      },
      tasksAndDeadlines: [
        {
          id: 't-sec-1',
          title: 'Report phishing attempt to internal InfoSec team',
          assignee: 'Me',
          dueDate: 'Immediate',
          urgency: 'High',
          completed: false
        }
      ],
      meetingEvents: [],
      security: {
        isSpamOrPhishing: true,
        riskScore: 98,
        riskLevel: 'Dangerous',
        warningFlags: [
          'Mismatched domain: update-auth-acme-portal.com instead of acme.org',
          'Suspicious wire transfer request ($14,500 USD)',
          'Artificial urgency ("Lock access within 120 minutes")',
          'Insecure HTTP link'
        ],
        analysisDetails: 'Severe phishing/credential harvesting attack with BEC (Business Email Compromise) financial wire request elements. Do not click links or enter credentials.'
      },
      sentiment: {
        emotionalTone: 'Coercive & Threatening',
        score: -0.9,
        keyPhrases: ['permanent mailbox suspension', 'MUST verify credentials', 'Failure to verify will lock access'],
        communicationAdvice: 'Do not reply to sender. Forward immediately to official security@acme.org inbox.'
      },
      smartReplies: [
        {
          id: 'sr-sec-1',
          label: 'Report to SecOps (Internal)',
          tone: 'Professional',
          content: '[To InfoSec] Flagging suspicious phishing email received from security-alert@update-auth-acme-portal.com attempting credential harvesting and wire fraud.'
        }
      ],
      followUpReminder: {
        recommended: false,
        timeframe: 'None',
        suggestedDate: '',
        reason: 'Malicious sender. No follow up needed.'
      },
      language: {
        detectedLanguage: 'English',
        isEnglish: true
      },
      analyzedAt: new Date().toISOString()
    }
  },
  {
    id: 'email-3',
    senderName: 'Prof. Elena Rostova',
    senderEmail: 'e.rostova@university.edu',
    recipient: 'me@student.university.edu',
    subject: 'AI & Data Science Research Fellowship - Interview Invitation & Project Proposal',
    snippet: 'Congratulations! Your application for the Fall Fellowship was shortlisted. Please choose an interview slot and submit your draft proposal by Friday.',
    body: `Dear Candidate,

I am pleased to inform you that your application for the Fall AI & Data Science Research Fellowship has been shortlisted among over 200 applicants!

Your background in natural language processing and machine learning stood out to the evaluation committee.

Next steps in the evaluation process:
1. Please review the attached Fellowship Charter and submit a 2-page Research Proposal Draft by Friday, August 14th at 5:00 PM.
2. Select your preferred 25-minute interview time slot for next Tuesday (August 18th) via the lab booking system.
3. Prepare a 5-slide overview of your previous projects for the interview.

If you have any questions regarding computing resources or stipend details, feel free to ask.

Looking forward to discussing your research vision.

Warm regards,
Prof. Elena Rostova
Chair of Machine Learning Laboratory | Department of Computer Science`,
    timestamp: '2026-08-06T16:20:00Z',
    category: 'Education',
    isRead: true,
    isStarred: true,
    isArchived: false,
    analysis: {
      summary: {
        tldr: 'Shortlisted for Fall AI Research Fellowship! Action required: 2-page proposal due Aug 14, interview booking for Aug 18.',
        keyPoints: [
          'Shortlisted among 200+ applicants.',
          'Submit 2-page Research Proposal Draft by Aug 14, 5:00 PM.',
          'Book 25-min interview slot for Tuesday Aug 18.',
          'Prepare 5-slide project presentation.'
        ],
        executiveSummary: 'Prof. Elena Rostova invited you for the Fall AI & Data Science Research Fellowship shortlist. High-importance career opportunity requiring proposal submission by Aug 14 and interview prep for Aug 18.'
      },
      priority: {
        level: 'High',
        urgencyScore: 85,
        reasoning: 'High value academic/career achievement with mandatory application deadlines.',
        flags: ['Shortlisted Notification', 'Proposal Deadline Aug 14', 'Interview Setup']
      },
      tasksAndDeadlines: [
        {
          id: 't-edu-1',
          title: 'Draft 2-page AI Research Proposal',
          assignee: 'Me',
          dueDate: '2026-08-14 17:00',
          urgency: 'High',
          completed: false
        },
        {
          id: 't-edu-2',
          title: 'Book 25-min interview slot for Aug 18',
          assignee: 'Me',
          dueDate: '2026-08-10',
          urgency: 'Medium',
          completed: false
        },
        {
          id: 't-edu-3',
          title: 'Prepare 5-slide project overview presentation',
          assignee: 'Me',
          dueDate: '2026-08-17',
          urgency: 'Medium',
          completed: false
        }
      ],
      meetingEvents: [
        {
          title: 'Fellowship Interview with Prof. Rostova',
          date: '2026-08-18',
          time: 'TBD (25 mins)',
          duration: '25 mins',
          locationOrLink: 'CS Dept Lab Room 402 / Zoom',
          attendees: ['e.rostova@university.edu']
        }
      ],
      security: {
        isSpamOrPhishing: false,
        riskScore: 2,
        riskLevel: 'Safe',
        warningFlags: [],
        analysisDetails: 'Legitimate university academic correspondence from verified faculty address.'
      },
      sentiment: {
        emotionalTone: 'Encouraging & Academic',
        score: 0.85,
        keyPhrases: ['pleased to inform you', 'stood out to evaluation committee', 'looking forward'],
        communicationAdvice: 'Reply with enthusiastic gratitude and confirm proposal submission timeline.'
      },
      smartReplies: [
        {
          id: 'sr-edu-1',
          label: 'Accept & Confirm Proposal Submission',
          tone: 'Enthusiastic',
          content: 'Dear Prof. Rostova,\n\nThank you so much for this wonderful opportunity! I am honored to be shortlisted for the Fellowship. I will submit my Research Proposal Draft prior to Friday, August 14th at 5 PM, and will book my interview slot today.\n\nBest regards,'
        },
        {
          id: 'sr-edu-2',
          label: 'Request Stipend / Resource Details',
          tone: 'Request Info',
          content: 'Dear Prof. Rostova,\n\nThank you for shortlisting my application. I am eager to proceed. Before submitting my proposal, could you kindly confirm whether GPU compute clusters are provided for model training?\n\nSincerely,'
        }
      ],
      followUpReminder: {
        recommended: true,
        timeframe: 'In 3 days',
        suggestedDate: '2026-08-10',
        reason: 'Ensure interview slot is booked and proposal draft outline is underway.'
      },
      language: {
        detectedLanguage: 'English',
        isEnglish: true
      },
      analyzedAt: new Date().toISOString()
    }
  },
  {
    id: 'email-4',
    senderName: 'Marcus Vance',
    senderEmail: 'm.vance@fintech-global.com',
    recipient: 'me@acme.org',
    subject: 'Q3 Enterprise SaaS Subscription Renewal & Contract Discount Terms',
    snippet: 'Attached is the revised Q3 SaaS renewal quote with a 15% early-bird discount if signed before August 20th.',
    body: `Hi Alex,

Hope you are having a productive week!

Following up on our call last Thursday regarding Acme's annual Enterprise Subscription renewal for FinTech Global Platform.

Key contract updates in this draft:
- Total user licenses expanded from 250 to 350 seats.
- Included 24/7 dedicated Premier Support tier at no additional charge.
- Early-Bird Discount: 15% discount applied ($42,500/year instead of $50,000/year) if countersigned by August 20, 2026.

Please review the attached contract with your procurement and legal counsel. Let me know if you would like to schedule a quick 15-minute call on Monday to walk through the line items.

Best,
Marcus Vance
Enterprise Account Executive | FinTech Global`,
    timestamp: '2026-08-05T09:30:00Z',
    category: 'Finance',
    isRead: true,
    isStarred: false,
    isArchived: false,
    analysis: {
      summary: {
        tldr: 'Q3 SaaS Renewal offer: 350 seats + Premier Support for $42.5k/yr (15% discount if signed by Aug 20).',
        keyPoints: [
          '350 user seats included (up from 250).',
          'Free Premier 24/7 Support tier included.',
          '$42,500/yr pricing requires signature by Aug 20, 2026.',
          'Review needed with Procurement & Legal.'
        ],
        executiveSummary: 'Marcus Vance from FinTech Global provided the Q3 renewal quote offering a 15% discount ($42.5k) if signed by August 20. Requires legal and procurement review.'
      },
      priority: {
        level: 'Medium',
        urgencyScore: 65,
        reasoning: 'Important financial decision with 2-week deadline for 15% cost savings.',
        flags: ['Contract Renewal', 'Financial Discount Aug 20']
      },
      tasksAndDeadlines: [
        {
          id: 't-fin-1',
          title: 'Forward renewal contract to Legal and Procurement',
          assignee: 'Me',
          dueDate: '2026-08-10',
          urgency: 'Medium',
          completed: false
        },
        {
          id: 't-fin-2',
          title: 'Confirm final decision before early-bird deadline',
          assignee: 'Procurement Lead',
          dueDate: '2026-08-20',
          urgency: 'Medium',
          completed: false
        }
      ],
      meetingEvents: [
        {
          title: 'Contract Line Items Walkthrough (Optional)',
          date: '2026-08-10',
          time: '11:00 AM EST',
          duration: '15 mins',
          locationOrLink: 'Zoom Call',
          attendees: ['m.vance@fintech-global.com']
        }
      ],
      security: {
        isSpamOrPhishing: false,
        riskScore: 3,
        riskLevel: 'Safe',
        warningFlags: [],
        analysisDetails: 'Standard commercial sales follow-up from verified corporate partner.'
      },
      sentiment: {
        emotionalTone: 'Professional & Persuasive',
        score: 0.7,
        keyPhrases: ['15% early-bird discount', 'at no additional charge', 'walk through line items'],
        communicationAdvice: 'Acknowledge receipt and state that contract was sent for internal review.'
      },
      smartReplies: [
        {
          id: 'sr-fin-1',
          label: 'Ack & Send to Legal',
          tone: 'Professional',
          content: 'Hi Marcus, thanks for sending over the revised terms and early-bird terms. I have forwarded the contract to our Legal and Procurement teams for review. Will follow up once they provide feedback.'
        },
        {
          id: 'sr-fin-2',
          label: 'Schedule Monday Call',
          tone: 'Direct',
          content: 'Hi Marcus, thanks for the proposal. Let us lock in a 15-minute call on Monday at 11:00 AM EST to discuss seat allocation. Please send an invite.'
        }
      ],
      followUpReminder: {
        recommended: true,
        timeframe: 'In 5 days',
        suggestedDate: '2026-08-12',
        reason: 'Check status of Legal review on subscription contract.'
      },
      language: {
        detectedLanguage: 'English',
        isEnglish: true
      },
      analyzedAt: new Date().toISOString()
    }
  },
  {
    id: 'email-5',
    senderName: 'Claire Dubois',
    senderEmail: 'c.dubois@design-studio.fr',
    recipient: 'me@acme.org',
    subject: 'Mise à jour du design UI/UX - Validation du Dashboard Client',
    snippet: 'Bonjour, nous avons finalisé la nouvelle maquette Figma pour le tableau de bord. Merci de valider la palette de couleurs avant vendredi.',
    body: `Bonjour,

J'espère que vous allez bien.

Notre équipe de design a terminé la révision complète des maquettes du tableau de bord d'administration (UI/UX v3).

Points clés à valider :
1. La nouvelle palette de couleurs sombres et neutres pour le mode nuit.
2. L'intégration de la vue analytique sur la page d'accueil.
3. Les composants d'accessibilité (contraste WCAG AAA).

Vous pouvez consulter les maquettes interactives directement sur Figma : https://figma.com/file/sample-dashboard-v3

Merci de nous donner vos retours d'ici le vendredi 14 août à 18h.

Bien cordialement,
Claire Dubois
Directrice Artistique | Design Studio Paris`,
    timestamp: '2026-08-04T11:10:00Z',
    category: 'Work',
    isRead: false,
    isStarred: false,
    isArchived: false,
    analysis: {
      summary: {
        tldr: 'French UI/UX Design update: Finalized Figma v3 admin dashboard. Feedback requested by Friday Aug 14 at 6 PM.',
        keyPoints: [
          'UI/UX v3 dashboard wireframes finished in Figma.',
          'Review dark theme palette, home analytics view, and WCAG AAA compliance.',
          'Feedback deadline: Friday August 14th at 6:00 PM.'
        ],
        executiveSummary: 'Claire Dubois from Design Studio Paris sent the updated v3 admin dashboard wireframes in French. Review required on Figma by Friday August 14th at 6 PM.'
      },
      priority: {
        level: 'Medium',
        urgencyScore: 58,
        reasoning: 'Active design iteration milestone with clear Friday feedback deadline.',
        flags: ['Design Review', 'French Language Email', 'Friday Deadline']
      },
      tasksAndDeadlines: [
        {
          id: 't-fr-1',
          title: 'Review Figma v3 dashboard wireframes & color palette',
          assignee: 'Me / Design Lead',
          dueDate: '2026-08-14 18:00',
          urgency: 'Medium',
          completed: false
        }
      ],
      meetingEvents: [],
      security: {
        isSpamOrPhishing: false,
        riskScore: 2,
        riskLevel: 'Safe',
        warningFlags: [],
        analysisDetails: 'Legitimate international design agency communication.'
      },
      sentiment: {
        emotionalTone: 'Polite & Collaborative',
        score: 0.8,
        keyPhrases: ['J\'espère que vous allez bien', 'Merci de nous donner vos retours'],
        communicationAdvice: 'Respond in French or English confirming design review before the Friday deadline.'
      },
      smartReplies: [
        {
          id: 'sr-fr-1',
          label: 'Confirm Review (French)',
          tone: 'Professional',
          content: 'Bonjour Claire,\n\nMerci pour cette mise à jour. Les nouvelles maquettes ont l\'air super ! Je vais revoir les maquettes Figma avec l\'équipe produit et je vous envoie nos retours avant vendredi 18h.\n\nBien à vous,'
        },
        {
          id: 'sr-fr-2',
          label: 'Confirm Review (English)',
          tone: 'Professional',
          content: 'Hi Claire,\n\nThank you for the update! I will review the Figma link with our product team and send our feedback by Friday 6 PM.\n\nBest regards,'
        }
      ],
      followUpReminder: {
        recommended: true,
        timeframe: 'In 3 days',
        suggestedDate: '2026-08-11',
        reason: 'Submit Figma design feedback before Friday.'
      },
      language: {
        detectedLanguage: 'French',
        isEnglish: false,
        englishTranslation: 'Hello,\n\nI hope you are doing well.\n\nOur design team has completed the full overhaul of the administration dashboard mockups (UI/UX v3).\n\nKey points to validate:\n1. The new dark neutral color palette for night mode.\n2. The integration of the analytics view on the home page.\n3. Accessibility components (WCAG AAA contrast).\n\nYou can view the interactive wireframes directly on Figma: https://figma.com/file/sample-dashboard-v3\n\nPlease provide your feedback by Friday August 14th at 6:00 PM.\n\nBest regards,\nClaire Dubois'
      },
      analyzedAt: new Date().toISOString()
    }
  }
];
