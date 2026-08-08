export type PriorityLevel = 'High' | 'Medium' | 'Low';
export type SecurityRiskLevel = 'Safe' | 'Suspicious' | 'Dangerous';
export type ReplyTone = 'Professional' | 'Direct' | 'Polite Decline' | 'Request Info' | 'Enthusiastic';

export interface EmailTask {
  id: string;
  title: string;
  assignee?: string;
  dueDate?: string;
  urgency: PriorityLevel;
  completed: boolean;
}

export interface MeetingEvent {
  title: string;
  date?: string;
  time?: string;
  duration?: string;
  locationOrLink?: string;
  attendees?: string[];
  calendarUrl?: string;
}

export interface SmartReply {
  id: string;
  label: string;
  tone: ReplyTone;
  content: string;
}

export interface EmailSummary {
  tldr: string;
  keyPoints: string[];
  executiveSummary: string;
}

export interface PriorityInfo {
  level: PriorityLevel;
  urgencyScore: number; // 0 - 100
  reasoning: string;
  flags: string[];
}

export interface SecurityAudit {
  isSpamOrPhishing: boolean;
  riskScore: number; // 0 - 100
  riskLevel: SecurityRiskLevel;
  warningFlags: string[];
  analysisDetails: string;
}

export interface SentimentAnalysis {
  emotionalTone: string;
  score: number; // -1.0 to 1.0 or 0 to 100
  keyPhrases: string[];
  communicationAdvice: string;
}

export interface FollowUpReminder {
  recommended: boolean;
  timeframe: string;
  suggestedDate: string;
  reason: string;
}

export interface LanguageInfo {
  detectedLanguage: string;
  isEnglish: boolean;
  englishTranslation?: string;
}

export interface AIAnalysisResult {
  summary: EmailSummary;
  priority: PriorityInfo;
  tasksAndDeadlines: EmailTask[];
  meetingEvents: MeetingEvent[];
  security: SecurityAudit;
  sentiment: SentimentAnalysis;
  smartReplies: SmartReply[];
  followUpReminder: FollowUpReminder;
  language: LanguageInfo;
  analyzedAt: string;
}

export interface EmailItem {
  id: string;
  senderName: string;
  senderEmail: string;
  recipient: string;
  subject: string;
  snippet: string;
  body: string;
  timestamp: string;
  category: 'Work' | 'Finance' | 'Education' | 'Personal' | 'Marketing' | 'Security';
  isRead: boolean;
  isStarred: boolean;
  isArchived: boolean;
  analysis?: AIAnalysisResult;
}

export interface FollowUpItem {
  id: string;
  emailId: string;
  emailSubject: string;
  senderName: string;
  timeframe: string;
  suggestedDate: string;
  reason: string;
  status: 'Pending' | 'Snoozed' | 'Done';
}
