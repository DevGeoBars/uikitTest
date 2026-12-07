import type { TTreeChildrenSource } from '@tflex/uikit/components/Grid/types';
import type { ProjectData } from './types';

export const generateProjectData = (type: TTreeChildrenSource = 'none'): ProjectData[] => {
  const types = ['Портфель', 'Проект', 'Подпроект'];
  const statuses = ['0 %', '25 %', '50 %', '75 %', '90 %', '100 %'];
  const users = ['Петров П.П.', 'Иванов И.И.', 'Сидорова А.В.', 'Кузнецов С.М.', 'Васильева Е.К.'];
  const folders = [null, 'project_files', 'modernization_docs', 'tech_docs', 'research_files'];

  const baseData = Array.from({ length: 1000 }, (_, index) => {
    const id = (33 + index).toString();
    const type = types[Math.min(index, 2)];
    const progress = statuses[Math.floor(Math.random() * statuses.length)];
    const isCompleted = progress === '100 %';

    return {
      id,
      guid: `${id}86feff-1b42-44a7-8345-6289eac1b${(20 + index).toString().padStart(2, '0')}`,
      type,
      budget_plan_value: type === 'Портфель' ? '0' : (Math.floor(Math.random() * 3000000) + 500000).toString(),
      budget_plan_unit: type === 'Портфель' ? '' : 'руб',
      budget_fact_value: type === 'Портфель' ? '0' : (Math.floor(Math.random() * 2500000) + 400000).toString(),
      budget_fact_unit: type === 'Портфель' ? '' : 'руб',
      budget_cost_value: type === 'Портфель' ? '0' : (Math.floor(Math.random() * 2800000) + 450000).toString(),
      budget_cost_unit: type === 'Портфель' ? '' : 'руб',
      s_classid: type,
      name: `Проект ${index + 1}: ${['Разработка', 'Модернизация', 'Создание', 'Внедрение', 'Оптимизация'][index % 5]} ${['системы', 'технологии', 'продукта', 'процесса', 'оборудования'][index % 5]}`,
      denotation: `${['РСТ', 'РНП', 'МСТ', 'ЦПУФ', 'ОЛМ'][index % 5]}-2024`,
      description: `Описание проекта ${index + 1}`,
      result: isCompleted ? 'Завершено' : 'В процессе',
      goal: `Цель проекта ${index + 1}`,
      mainscheduledplan_name: `План проекта ${index + 1}`,
      mainscheduledplan_progress: progress,
      mainscheduledplan_startdate: '01.08.2025',
      mainscheduledplan_enddate: '31.01.2027',
      mainscheduledplan_durationindays: (Math.floor(Math.random() * 400) + 100).toString(),
      mainscheduledplan_actualstartdate: isCompleted
        ? '2024-01-20T09:00:00'
        : Math.random() > 0.3
          ? '2024-01-20T09:00:00'
          : null,
      mainscheduledplan_actualenddate: isCompleted ? '2024-09-25T18:00:00' : null,
      mainscheduledplan_actualdurationindays: isCompleted ? (Math.floor(Math.random() * 300) + 50).toString() : '0',
      mainscheduledplan_s_guid: `${id}d7059a-f54a-47e6-ab8b-1b4d8d995a${(60 + index).toString().padStart(2, '0')}`,
      mainscheduledplan_projectelemanswerableuser_shortname: users[index % users.length],
      mainscheduledplan_projectelemanswerableuser_photo: null,
      filesfolder_name: folders[index % folders.length],
      number: index + 1,
      isShowRoadmap: index % 3 === 0 ? 'нет' : 'да',
    };
  });

  // Вариант 1: Данные с полем children (вложенная структура)
  if (type === 'children') {
    const portfolioItems = baseData.filter(item => item.type === 'Портфель').slice(0, 3);
    const projectItems = baseData.filter(item => item.type === 'Проект').slice(0, 15);
    const subprojectItems = baseData.filter(item => item.type === 'Подпроект');

    return portfolioItems.map((portfolio, portfolioIndex) => ({
      ...portfolio,
      children: projectItems.slice(portfolioIndex * 5, (portfolioIndex + 1) * 5).map((project, projectIndex) => ({
        ...project,
        children: subprojectItems
          .slice(projectIndex * 100, (projectIndex + 1) * 100)
          .map(subproject => ({ ...subproject })),
      })),
    }));
  }

  // Вариант 2: Плоские данные с полем parent/parentId (указывают на родителя)
  if (type === 'parent') {
    // Привяжем проекты к портфелям, подпроекты к проектам детерминированно
    const portfolios = baseData.filter(i => i.type === 'Портфель');
    const projects = baseData.filter(i => i.type === 'Проект');
    const subprojects = baseData.filter(i => i.type === 'Подпроект');

    const projectWithParent = projects.map((proj, idx) => {
      const parent = portfolios[idx % portfolios.length];
      return { ...proj, parent: parent.id };
    });

    const subWithParent = subprojects.map((sp, idx) => {
      const parent = projectWithParent[idx % projectWithParent.length];
      return { ...sp, parent: parent.id };
    });

    // Портфели — корни
    const portfoliosWithParent = portfolios.map(p => ({ ...p, parent: null as string | null }));

    return [...portfoliosWithParent, ...projectWithParent, ...subWithParent];
  }

  // Вариант 3: Кастомная структура с нестандартными ключами
  if (type === 'custom') {
    const portfolioItems = baseData.filter(item => item.type === 'Портфель').slice(0, 2);
    const projectItems = baseData.filter(item => item.type === 'Проект').slice(0, 8);
    const subprojectItems = baseData.filter(item => item.type === 'Подпроект').slice(0, 20);

    // Создаем структуру с кастомными ключами вместо стандартных 'children'
    return portfolioItems.map((portfolio, portfolioIndex) => {
      // Кастомный ключ для детей первого уровня
      const customPortfolio = {
        ...portfolio,
        subItems: projectItems.slice(portfolioIndex * 4, (portfolioIndex + 1) * 4).map((project, projectIndex) => {
          // Кастомный ключ для детей второго уровня
          const customProject = {
            ...project,
            tasks: subprojectItems.slice(projectIndex * 5, (projectIndex + 1) * 5).map(subproject => {
              // Кастомный ключ для детей третьего уровня (пустой массив)
              return {
                ...subproject,
                subtasks: [] as ProjectData[],
              };
            }),
          };
          return customProject;
        }),
      };
      return customPortfolio as unknown as ProjectData;
    });
  }

  // Вариант 4: Плоские данные (по умолчанию)
  return baseData;
};
