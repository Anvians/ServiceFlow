// Search for user input as plain text, ignoring case.
export const contains = (text) => ({
  $regex: text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
  $options: 'i',
});
