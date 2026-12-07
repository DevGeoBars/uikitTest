/**
 * Интерфейс для данных проекта согласно примеру
 * Это пример типа для демонстрации работы Grid
 */
export interface ProjectData {
  id: string | number;
  guid: string;
  type: string;
  budget_plan_value: string;
  budget_plan_unit: string;
  budget_fact_value: string;
  budget_fact_unit: string;
  budget_cost_value: string;
  budget_cost_unit: string;
  s_classid: string;
  name: string;
  denotation: string;
  description: string;
  result: string;
  goal: string;
  mainscheduledplan_name: string;
  mainscheduledplan_progress: string;
  mainscheduledplan_startdate: string;
  mainscheduledplan_enddate: string;
  mainscheduledplan_durationindays: string;
  mainscheduledplan_actualstartdate: string | null;
  mainscheduledplan_actualenddate: string | null;
  mainscheduledplan_actualdurationindays: string;
  mainscheduledplan_s_guid: string;
  mainscheduledplan_projectelemanswerableuser_shortname: string;
  mainscheduledplan_projectelemanswerableuser_photo: null;
  filesfolder_name: string | null;
  number: number;
  // Дополнительные поля для разных сценариев
  children?: ProjectData[];
  hasChildren?: boolean;
  __hasChildren?: boolean; // Системный параметр: наличие детей (load-on-demand)
  parentId?: string | number | null;
  /** Родитель в плоском дереве (`childrenSource: 'parent'`). */
  parent?: string | number | null;
  level?: number;
  itemType?: 'portfolio' | 'project' | 'subproject';
  canHaveChildren?: boolean;
  /** Для демо динамического disabled в контекстном меню (как в Gantt) */
  isShowRoadmap?: string;
}
