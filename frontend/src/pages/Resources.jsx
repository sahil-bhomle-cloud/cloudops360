import { Card, PageHead } from '../components/ui';
import ResourceTable from '../components/ResourceTable';

export default function Resources({ data, demo, query }) {
  return (
    <>
      <PageHead title="Cloud Resources" desc="Every tracked resource with its region, environment and estimated cost." />
      <Card demo={demo.resources}><ResourceTable rows={data.resources} globalQuery={query} /></Card>
    </>
  );
}
