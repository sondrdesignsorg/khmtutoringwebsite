import { buildFaqSchema, JsonLd } from '@/components/StructuredData';
import { HOME_FAQS } from '@/lib/home/faqs';

export default function HomeDocumentHead() {
  return <JsonLd schema={buildFaqSchema(HOME_FAQS)} />;
}
