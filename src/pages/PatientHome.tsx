import { AppShell } from "../components/operational/AppShell";
import {
  Badge,
  Button,
  MetricCard,
  ProgressBar,
  ReferenceList,
} from "../components/operational/ui";
import { useAuth } from "../contexts/AuthContext";
import { patientMetrics } from "../data/referenceData";

export function PatientHome() {
  const { session } = useAuth();
  const firstName = session?.name?.split(" ")[0];

  return (
    <AppShell role="PACIENTE">
      {(pending) => (
        <div className="dashboard-page">
          <h1>{firstName ? `Olá, ${firstName}!` : "Olá!"}</h1>
          <p>Veja seu próximo atendimento e acompanhe seu cuidado.</p>
          <p className="reference-warning">Dados de referência · sem conexão com a agenda.</p>
          <div className="metrics-grid metrics-grid--three">
            {patientMetrics.map(([label, value, detail]) => (
              <MetricCard key={label} label={label} value={value} detail={detail} />
            ))}
          </div>
          <section className="op-section patient-professional">
            <h2>Meu Fisioterapeuta</h2>
            <div className="professional-reference">
              <img src="/assets/operational/4e11e.svg" alt="" />
              <div>
                <h3>Profissional definido pela clínica</h3>
                <p>O vínculo será exibido quando estiver disponível na integração.</p>
              </div>
            </div>
            <div className="op-actions op-actions--three">
              <Button variant="secondary" onClick={pending}>
                Ver meus exercícios
              </Button>
              <Button variant="tertiary" onClick={pending}>
                Agendar sessão
              </Button>
              <Button variant="tertiary" onClick={pending}>
                Falar com a clínica
              </Button>
            </div>
          </section>
          <div className="dashboard-columns">
            <section className="op-section">
              <h2>Próximas sessões</h2>
              <Badge>Confirmado</Badge>
              <ReferenceList
                title="09/09/2026 · 16:00"
                subtitle="Dados de referência · Unidade Paraíso"
                onClick={pending}
              />
              <Button full onClick={pending}>
                Agendar sessão
              </Button>
              <Button full variant="secondary" onClick={pending}>
                Ver agendamentos
              </Button>
            </section>
            <section className="op-section">
              <h2>Meu pacote</h2>
              <div className="info-card">
                <h3>Pacote de 10 sessões</h3>
                <p>4 utilizadas · 6 restantes</p>
              </div>
              <ProgressBar used={4} total={10} />
              <p>Acompanhe suas sessões e consulte os detalhes do seu plano.</p>
              <Button full variant="tertiary" onClick={pending}>
                Ver meu pacote
              </Button>
            </section>
          </div>
          <div className="info-card">
            <h3>Prepare-se para sua sessão</h3>
            <p>Chegue 10 minutos antes. Consulte as regras de cancelamento para alterações.</p>
          </div>
        </div>
      )}
    </AppShell>
  );
}
