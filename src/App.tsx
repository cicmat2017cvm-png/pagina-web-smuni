/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { PublicSite } from './components/PublicSite';
import { VirtualClassroom } from './components/VirtualClassroom';
import type {
  AppSpace,
  AulaRoute,
  PreEnrollmentRecord,
  PreEnrollmentStatus,
  SimulacroAttempt,
} from './types/smuni';

const PRE_ENROLLMENT_KEY = 'smuni_pre_enrollments_v1';
const ATTEMPTS_KEY = 'smuni_deco_attempts_v1';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [space, setSpace] = useState<AppSpace>('public');
  const [aulaInitialRoute, setAulaInitialRoute] = useState<AulaRoute>('acceso');
  const [preEnrollments, setPreEnrollments] = useState<PreEnrollmentRecord[]>(() =>
    loadStored<PreEnrollmentRecord[]>(PRE_ENROLLMENT_KEY, [])
  );
  const [attempts, setAttempts] = useState<SimulacroAttempt[]>(() =>
    loadStored<SimulacroAttempt[]>(ATTEMPTS_KEY, [])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        PRE_ENROLLMENT_KEY,
        JSON.stringify(preEnrollments)
      );
    } catch {
      // ignore storage quota errors
    }
  }, [preEnrollments]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts));
    } catch {
      // ignore storage quota errors
    }
  }, [attempts]);

  const handleEnterAula = (route: AulaRoute = 'acceso') => {
    setAulaInitialRoute(route);
    setSpace('aula');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleExitToPublic = () => {
    setSpace('public');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleAddPreEnrollment = (record: PreEnrollmentRecord) => {
    setPreEnrollments((prev) => [record, ...prev]);
  };

  const handleUpdatePreEnrollmentStatus = (
    id: string,
    status: PreEnrollmentStatus
  ) => {
    setPreEnrollments((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const paymentStatus =
          status === 'matriculada'
            ? 'aprobado'
            : status === 'pendiente_pago'
            ? 'revision'
            : item.paymentStatus;
        const accessStatus =
          status === 'matriculada' ? 'habilitado' : 'pendiente';
        return {
          ...item,
          status,
          paymentStatus,
          accessStatus,
        };
      })
    );
  };

  const handleSaveAttempt = (attempt: SimulacroAttempt) => {
    setAttempts((prev) => [attempt, ...prev]);
  };

  if (space === 'aula') {
    return (
      <VirtualClassroom
        initialRoute={aulaInitialRoute}
        onExitToPublic={handleExitToPublic}
        preEnrollments={preEnrollments}
        onUpdatePreEnrollmentStatus={handleUpdatePreEnrollmentStatus}
        attempts={attempts}
        onSaveAttempt={handleSaveAttempt}
      />
    );
  }

  return (
    <PublicSite
      onEnterAula={handleEnterAula}
      preEnrollments={preEnrollments}
      onAddPreEnrollment={handleAddPreEnrollment}
    />
  );
}
