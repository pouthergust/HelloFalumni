import React, { useEffect, useMemo, useState } from 'react';
import GoToList from '../Buttons/GoToList';
import { Student } from '../../models/forms/Student';
import { listStudents } from '../../services/data';
import Title from '../Title';

function Students() {
  const [students, setStudents] = useState<Student[]>([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    listStudents()
      .then((savedStudents) => {
        setStudents(savedStudents);
      })
      .catch(() => setError('Não foi possível carregar os alunos.'))
      .finally(() => setIsLoading(false));
  }, []);

  const upcomingStudents = useMemo(() => {
    return [...students]
      .sort((first, second) => (first.dueDate || '').localeCompare(second.dueDate || ''))
      .slice(0, 6);
  }, [students]);

  return (
    <div className="container">
      <GoToList title="Alunos" navigateTo="/lista/alunos"/>
      <Title title="Mensalidades proximas"/>
      {isLoading ? <p>Carregando mensalidades...</p> : null}
      {error ? <p>{error}</p> : null}
      {!isLoading && !upcomingStudents.length ? <p>Nenhum aluno cadastrado.</p> : null}
      <ul>
        {upcomingStudents.map((element, index) => {
          return (
            <li key={element.id || index} className="c-students__items">
              <span>{element.name}</span>
              <span>{element.dueDate || 'Sem vencimento'}</span>
            </li>
          )
        })}
      </ul>
    </div>
  );
}

export default Students;
