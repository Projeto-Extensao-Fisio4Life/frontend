import { AppShell } from "../components/operational/AppShell";
import { Button, MetricCard, ReferenceList, Select } from "../components/operational/ui";
import { useAuth } from "../contexts/AuthContext";
import { physiotherapistSchedule } from "../data/referenceData";

export function PhysiotherapistHome() {
  const { session } = useAuth();
  const firstName = session?.name?.split(" ")[0];
  return (
    <AppShell role="FISIOTERAPEUTA">
      {(pending) => (
        <div className="dashboard-page">
          <h1>{firstName ? `Olá, ${firstName}!` : "Olá!"}</h1>
          <h3>Sábado, 5 de setembro de 2026</h3>
          <p className="reference-warning">Agenda de referência · sem integração clínica.</p>
          <div className="metrics-grid">
            <MetricCard
              label="Agenda do dia"
              value="5 atendimentos"
              detail="4 sessões · 1 avaliação"
            />
            <MetricCard label="Locais de atendimento" value="2 unidades" detail="Paraíso · Moema" />
          </div>
          <div className="dashboard-columns">
            <section className="agenda-section">
              <h2>Agenda do dia</h2>
              <Select label="Unidade" defaultValue="todas">
                <option value="todas">Todas as unidades</option>
                <option value="paraiso">Paraíso</option>
                <option value="moema">Moema</option>
              </Select>
              {physiotherapistSchedule.map(([title, subtitle]) => (
                <ReferenceList key={title} title={title} subtitle={subtitle} onClick={pending} />
              ))}
              <Button full variant="secondary" onClick={pending}>
                Ver agenda completa
              </Button>
            </section>
            <section className="op-section">
              <h2>Pacientes do dia</h2>
              {physiotherapistSchedule.slice(0, 3).map(([title], index) => (
                <ReferenceList
                  key={title}
                  title={title.split(" · ")[1]}
                  subtitle={`${title.split(" · ")[0]} · ${index === 1 ? "Avaliação" : "Sessão"}`}
                  onClick={pending}
                />
              ))}
              <Button full variant="tertiary" onClick={pending}>
                Ver todos os pacientes
              </Button>
              <h3>Organize sua agenda</h3>
              <Button full onClick={pending}>
                Novo agendamento
              </Button>
              <Button full variant="secondary" onClick={pending}>
                Cadastrar disponibilidade
              </Button>
              <small>Confira os horários e bloqueios antes de abrir novos períodos.</small>
            </section>
          </div>
        </div>
      )}
    </AppShell>
  );
}
