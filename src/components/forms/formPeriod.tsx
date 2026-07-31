import React, { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FormField } from '../../models/forms/FormField';
import { Period, periodInitialState } from '../../models/forms/Period';
import { getPeriodById, savePeriod } from '../../services/data';
import FormBasicBoilerplate from './formBasicBoilerplate';

function FormsPeriod() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [period, setPeriod] = useState<Period>(periodInitialState);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const periodId = searchParams.get('id');
  const isReadOnly = searchParams.get('mode') === 'view';

  const formFields: FormField[] = [
    { field: 'nome', type: 'text', value: period.name,
    change: (e: ChangeEvent<HTMLInputElement>) => setPeriod({...period, name: e.target.value})},

    { field: 'horário inicial', type: 'time', value: period.classScheduleStart,
    change: (e: ChangeEvent<HTMLInputElement>) => setPeriod({...period, classScheduleStart: e.target.value})},

    { field: 'horário final', type: 'time', value: period.classScheduleEnd,
    change: (e: ChangeEvent<HTMLInputElement>) => setPeriod({...period, classScheduleEnd: e.target.value})},

    { field: 'máximo de alunos', type: 'number', value: period.maxStudent,
    change: (e: ChangeEvent<HTMLInputElement>) => setPeriod({...period, maxStudent: Number(e.target.value)})},
  ];

  useEffect(() => {
    if (!periodId) {
      return;
    }

    setIsLoading(true);
    getPeriodById(periodId)
      .then((savedPeriod) => {
        if (savedPeriod) {
          setPeriod(savedPeriod);
          return;
        }

        setError('Período não encontrado.');
      })
      .catch(() => setError('Não foi possível carregar o período.'))
      .finally(() => setIsLoading(false));
  }, [periodId]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (isReadOnly) {
      navigate('/home');
      return;
    }

    setError('');
    setIsSaving(true);

    try {
      await savePeriod(period);
      navigate('/home');
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Não foi possível salvar o período.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <FormBasicBoilerplate
      title={isReadOnly ? 'Visualização de Período' : 'Cadastro de Período'}
      handleSubmit={handleSubmit}
    >
      {isLoading ? <p>Carregando período...</p> : null}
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
        {isReadOnly ? 'Voltar para home' : isSaving ? 'Salvando...' : 'Enviar'}
      </button>
    </FormBasicBoilerplate>
  );
}

export default FormsPeriod;
