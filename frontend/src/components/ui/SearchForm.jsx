import Button from './Button.jsx';

// Searches on submit, so typing does not send a request per key.
export default function SearchForm({ label, onSearch, value = '' }) {
  return (
    <form
      role="search"
      className="flex w-full gap-2 sm:w-auto"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(new FormData(event.currentTarget).get('q').trim());
      }}
    >
      <input
        name="q"
        key={value} // refill the box when Back or Forward changes the search
        defaultValue={value}
        type="search"
        maxLength={50}
        aria-label={label}
        placeholder={label}
        className="min-w-0 flex-1 sm:w-72 rounded-lg border border-slate-300 bg-white px-3 py-2"
      />
      <Button type="submit" variant="secondary">
        Search
      </Button>
    </form>
  );
}
