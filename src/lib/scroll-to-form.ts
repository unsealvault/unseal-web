export const scrollToForm = () => {
    const formElement = document.querySelector('textarea');
    if (formElement) {
      formElement.focus();
      formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };