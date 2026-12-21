// Add entries only after checking the complete page against the exact edition.
// Example schema (not approval): '2022/1/1': {lesson:true, exercises:true, fullMatch:true}.
export const pageVerification = Object.freeze({});
export function pageIsReady(key, lesson, note, registry = pageVerification) {
 const review = Object.hasOwn(registry, key) ? registry[key] : null;
 const exercises = [note?.groups, note?.practice].some(items => Array.isArray(items) && items.length > 0);
 return Boolean(lesson && exercises && review?.lesson === true && review.exercises === true && review.fullMatch === true);
}
