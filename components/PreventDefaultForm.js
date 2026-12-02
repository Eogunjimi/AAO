"use client";

// A form that only cancels submission, optionally forwarding the visitor to
// another page. Used by the quick-quote and sidebar assessment forms.
export function PreventDefaultForm({ redirectTo, children, ...props }) {
  function handleSubmit(event) {
    event.preventDefault();
    if (redirectTo) window.location.href = redirectTo;
  }

  return (
    <form {...props} onSubmit={handleSubmit}>
      {children}
    </form>
  );
}