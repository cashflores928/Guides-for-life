export function prepareGuide({ author, title, body }) {
  const guide = {
    author: author.trim(),
    title: title.trim(),
    body: body.trim(),
  };

  if (!guide.author || !guide.title || !guide.body) {
    throw new Error("Please fill in your name, a title, and your guide.");
  }
  if (guide.author.length > 60 || guide.title.length > 120 || guide.body.length > 5000) {
    throw new Error("Your guide exceeds the allowed length.");
  }
  return guide;
}
