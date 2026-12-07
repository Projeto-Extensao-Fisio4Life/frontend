import { AppShell } from "../components/operational/AppShell";
import { Button, MetricCard, ReferenceList, Select } from "../components/operational/ui";
import { administratorMetrics } from "../data/referenceData";

export function AdministratorHome() {
  return (
    <AppShell role="DONO_CLINICA">
      {(pending) => (
        <div className="dashboard-page dashboard-page--admin">
          <h1>Dashboard</h1>
          <p className="reference-warning">
            Dados das telas de referência · sem integração financeira
          </p>
          <div className="filter-grid">
            <Select label="Unidade" defaultValue="todas">
              <option value="todas">Todas as unidades</option>
              <option value="paraiso">Paraíso</option>
              <option value="moema">Moema</option>
            </Select>
            <Select label="Período" defaultValue="setembro">
              <option value="setembro">Setembro 2026</option>
            </Select>
          </div>
          <div className="metrics-grid">
            {administratorMetrics.map(([label, value, detail]) => (
              <MetricCard key={label} label={label} value={value} detail={detail} />
            ))}
          </div>
          <h2>Agendamentos de referência</h2>
          <ReferenceList
            title="09:00 · Carlos Lima"
            subtitle="Profissional de referência · Unidade Paraíso"
            onClick={pending}
          />
          <ReferenceList
            title="10:00 · João Pereira"
            subtitle="Profissional de referência · Unidade Paraíso"
            onClick={pending}
          />
          <Button full variant="secondary" onClick={pending}>
            Ver agendamentos
          </Button>
        </div>
      )}
    </AppShell>
  );
}
