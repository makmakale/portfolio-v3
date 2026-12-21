import DetailsTemplate from "work/components/ui/details-template";
import ContentList from "work/components/ui/content-list";

export default function Description() {
  return (
    <DetailsTemplate title="Responsibilities">
      <ContentList>
          <li>Built and extended the Transaction Monitor module: multi-field search and filtering, URL-persisted search/filter state, and CSV export aligned with filtered results</li>
          <li>Implemented Provider Management features: Endpoints configuration, Wallets, Global Configuration, MSISDN validation rules, and error-code mapping with CSV import/export (multi-delimiter support)</li>
          <li>Built Promo Management UI screens integrated with backend REST APIs, including form validation for required fields using Zod schemas</li>
          <li>Developed the product Catalog UI by integrating new backend endpoints</li>
          <li>Migrated component test suites from Enzyme to React Testing Library across modules</li>
          <li>Migrated feature-level state management from local component state to Zustand</li>
          <li>Participated in migrating the build toolchain from Create React App/Craco to Vite and upgrading TypeScript to v5+</li>
          <li>Integrated and maintained the internal Ant Design-based UI kit</li>
          <li>Wrote unit and integration tests with Jest and React Testing Library, contributing to and maintaining code coverage targets</li>
      </ContentList>
    </DetailsTemplate>
  );
}
