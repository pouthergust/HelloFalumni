import React, { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Class, classInitialState } from '../../models/forms/Class';
import { FormField } from '../../models/forms/FormField';
import { getClassById, saveClass } from '../../services/data';
import FormBasicBoilerplate from './formBasicBoilerplate';

function FormsClass() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [course, setCourse] = useState<Class>(classInitialState);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const courseId = searchParams.get('id');
  const isReadOnly = searchParams.get('mode') === 'view';

  const formFields: FormField[] = [
    { field: 'nome', type: 'text', value: course.name,
    change: (e: ChangeEvent<HTMLInputElement>) => setCourse({...course, name: e.target.value})},

    { field: 'duração', type: 'number', value: course.duration,
    change: (e: ChangeEvent<HTMLInputElement>) => setCourse({...course, duration: e.target.value})},

    { field: 'valor', type: 'number', value: course.value,
    change: (e: ChangeEvent<HTMLInputElement>) => setCourse({...course, value: e.target.value})},

    { field: 'parcela', type: 'number', value: course.parcel,
    change: (e: ChangeEvent<HTMLInputElement>) => setCourse({...course, parcel: e.target.value})},

    { field: 'descrição', type: 'text', value: course.description,
    change: (e: ChangeEvent<HTMLInputElement>) => setCourse({...course, description: e.target.value})},
  ];

  useEffect(() => {
    if (!courseId) {
      return;
    }

    setIsLoading(true);
    getClassById(courseId)
      .then((savedCourse) => {
        if (savedCourse) {
          setCourse(savedCourse);
          return;
        }

        setError('Curso não encontrado.');
      })
      .catch(() => setError('Não foi possível carregar o curso.'))
      .finally(() => setIsLoading(false));
  }, [courseId]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (isReadOnly) {
      navigate('/lista/cursos');
      return;
    }

    setError('');
    setIsSaving(true);

    try {
      await saveClass({
        ...course,
        duration: Number(course.duration),
        value: Number(course.value),
        parcel: Number(course.parcel),
      });
      navigate('/lista/cursos');
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Não foi possível salvar o curso.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <FormBasicBoilerplate
      title={isReadOnly ? 'Visualização de Curso' : 'Cadastro de Cursos'}
      handleSubmit={handleSubmit}
    >
      {isLoading ? <p>Carregando curso...</p> : null}
      {error ? <p>{error}</p> : null}
      {formFields.map((element, key) => {
        return (
          <label className="c-label" htmlFor={element.field} key={key}><p>{element.field}</p>
            <input 
              id={element.field}
              className="c-input" 
              type={element.type} 
              placeholder={element.field}
              value={element.value as string}
              onChange={element.change}
              disabled={isLoading || isSaving || isReadOnly}
              required
            />
          </label>
        )
      })}

      <button className="c-button --pri --submit" disabled={isLoading || isSaving}>
        {isReadOnly ? 'Voltar para cursos' : isSaving ? 'Salvando...' : 'Enviar'}
      </button>
    </FormBasicBoilerplate>
  );
}

export default FormsClass;
