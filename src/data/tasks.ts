import type { Task } from "../types";

// Mock data. In a real app this would come from an API.
export const initialTasks: Task[] = [
  { id: 1, title: "Label street images", status: "pending", dataType: "image", assignee: null, description: "Draw boxes around every car and pedestrian in 40 street photos." },
  { id: 2, title: "Review chatbot replies", status: "in_progress", dataType: "text", assignee: "Maria", description: "Rate 25 chatbot answers as helpful, unhelpful or unsafe." },
  { id: 3, title: "Transcribe support calls", status: "done", dataType: "audio", assignee: "James", description: "Write out 10 short customer support calls word for word." },
  { id: 4, title: "Tag product photos", status: "pending", dataType: "image", assignee: null, description: "Add a category tag (shoes, bags, jackets) to 60 product photos." },
  { id: 5, title: "Check translation quality", status: "in_progress", dataType: "text", assignee: "Ana", description: "Mark each Spanish translation as correct or needs fixing." },
  { id: 6, title: "Label speaker emotion", status: "pending", dataType: "audio", assignee: null, description: "Pick the main emotion (calm, angry, happy) for 30 voice clips." },
  { id: 7, title: "Review prompt answers", status: "done", dataType: "text", assignee: "Maria", description: "Compare two model answers per prompt and pick the better one." },
  { id: 8, title: "Outline medical scans", status: "in_progress", dataType: "image", assignee: "Leo", description: "Outline the highlighted area in 15 practice scans." },
];
