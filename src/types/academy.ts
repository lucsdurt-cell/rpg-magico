// Initial contracts, not a declaration of strict TypeScript coverage for JS runtime.
export type AcademyMode='theory'|'practice';
export type Grade='O'|'E'|'A'|'P'|'D'|'T';
export interface AcademicUnit {readonly id:string;readonly level:number;readonly title:string;readonly prerequisite:string|null;readonly restricted:boolean}
export interface SubjectDefinition {readonly id:string;readonly name:string;readonly teacher:string;readonly firstYear:number;readonly lastYear:number;readonly category:string;readonly units:readonly AcademicUnit[];readonly practice:string;readonly source:string}
export interface SchoolDefinition {readonly id:string;readonly name:string;readonly version:number;readonly source:string;readonly subjects:readonly string[];readonly houses:readonly string[];readonly roles:readonly string[]}
export interface AcademicKnowledge {theory:number;practice:number;minutes:number;sessions:number}
export interface Attendance {present:number;missed:number;cancelled:number}
export interface AcademicResult {subject:string;level:number;theory:number;practice:number;score:number;grade:Grade;passed:boolean}
export interface AcademicExam {key:string;year:number;level:number;at:number;kind:'Anual'|'NOM'|'NIEM';results:AcademicResult[]}
export interface AcademicLearner {knowledge:Record<string,AcademicKnowledge>;attendance:Record<string,Attendance>;exams:AcademicExam[];assignments:Record<string,{at:number;grade:Grade}>;sessions:number}
export interface Enrollment {at:number;startYear:number;status:'active'|'ended';electives:string[]}
export interface AcademicLesson {subject:string;teacher:string;weekday:number;minute:number;minutes:number;level:number;room:string}
export interface SchoolJourney {departure:number;arrival:number;from:string;to:string;source:string}
export interface AcademyInstance {version:1;campaignId:string;created:number;profile:'hogwarts-v1';location:string;admission:'offered'|'accepted'|'eligible'|'unavailable'|'declined'|'enrolled';house:string|null;enrollment:Enrollment|null;player:AcademicLearner;students:Record<string,AcademicLearner>;auto:boolean;permissions:string[];loan:{book:string;at:number;due:number}|null;journey?:SchoolJourney|null}
export interface SpecializedKnowledgeContract {id:string;academicUnit:string;requiredTheory:number;requiredPractice:number;requiresIndependentTechnique:boolean}
// Contracts for later stages only; no specialization, spell mastery or temporal duplication.
export interface AdvancedLearningAuthorization {studentId:string;unitId:string;authorityId:string;issuedAt:number;expiresAt:number|null}
export interface TemporalStudyException {status:'not-implemented';requiresSeparateValidatedMechanism:true}
