import { resourceRegion } from "../data/resourcesDashboard.js";
import { normalizeSearch, prepareSearch } from "./everydaySearch.js";

export const normalizeResourceQuery = normalizeSearch;

// Public catalog only. Queries stay in component memory, never in URLs or storage.
export function searchResources(sections, { query = "", region = "All resources", need = "", contact = "", translateText = value => value } = {}) {
  const search = prepareSearch(query);
  const seen = new Set();
  return sections.flatMap(section => section.resources.map(resource => ({ resource, section })))
    .filter(({ resource, section }) => {
      if (need && section.id !== need) return false;
      if (region !== "All resources" && resourceRegion(resource) !== region) return false;
      if (contact && !resource.actions.some(action => action.kind === contact)) return false;
      return true;
    })
    .map(({ resource, section }) => {
      const fields = [resource.title, resource.description, section.label, resourceRegion(resource), ...resource.actions.map(action => action.label)];
      const text = normalizeResourceQuery(fields.flatMap(value => [value, translateText(value)]).join(" "));
      const score = search.score(resource.id, text);
      const safety = section.id === "urgent-help" || section.id === "warning-signs";
      return { resource, section, score, safety };
    })
    .filter(({ resource, score }) => {
      if (!score || seen.has(resource.id)) return false;
      seen.add(resource.id);
      return true;
    })
    .sort((a, b) => (search.safetyIntent ? Number(b.safety) - Number(a.safety) : 0) || b.score - a.score)
    .map(({ resource, section }) => ({ resource, section }));
}
