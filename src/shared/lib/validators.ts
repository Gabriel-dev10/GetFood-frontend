export function validateEmail(email: string): boolean {
  return /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email);
}

export function formatCPF(value: string): string {
  return value
    .replace(/\D/g, '')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1-$2')
    .slice(0, 14);
}

export function validateCPF(cpf: string): boolean {
  const cleaned = cpf.replace(/[^\d]+/g, '');
  if (cleaned.length !== 11 || /^(\d)\1+$/.test(cleaned)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) sum += Number(cleaned[i]) * (10 - i);
  let rev = 11 - (sum % 11);
  if (rev >= 10) rev = 0;
  if (rev !== Number(cleaned[9])) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) sum += Number(cleaned[i]) * (11 - i);
  rev = 11 - (sum % 11);
  if (rev >= 10) rev = 0;
  if (rev !== Number(cleaned[10])) return false;

  return true;
}

export function validateTelefone(telefone: string): boolean {
  return /^(\(?\d{2}\)?\s?)?(\d{4,5}-?\d{4})$/.test(telefone.replace(/\s/g, ''));
}

export interface FormDataInput {
  name: string;
  email: string;
  telefone: string;
}

export function validateForm(data: FormDataInput): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.name.trim()) errors.name = 'O nome completo é obrigatório.';

  if (!data.email.trim()) {
    errors.email = 'O e-mail é obrigatório.';
  } else if (!validateEmail(data.email)) {
    errors.email = 'E-mail inválido.';
  }

  if (!data.telefone.trim()) {
    errors.telefone = 'O telefone é obrigatório.';
  } else if (!validateTelefone(data.telefone)) {
    errors.telefone = 'Telefone inválido.';
  }

  return errors;
}
