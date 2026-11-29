'use server';

import { revalidatePath } from 'next/cache';
import { apiFetch, ApiError } from '@/lib/api';
import { getSession } from '@/lib/session';
import type { Category, Product } from '@/types/product';

export interface ActionResult {
  ok: boolean;
  message: string;
}

export interface ProductInput {
  nombre: string;
  precio: string;
  descripcion: string;
  CategoryId: string;
  ImageUrl: string;
}

async function ensureAdmin(): Promise<ActionResult | null> {
  const session = await getSession();
  if (!session) return { ok: false, message: 'Tu sesión expiró. Vuelve a iniciar sesión.' };
  if (session.role !== 'ADMIN') return { ok: false, message: 'No tienes permisos para esta acción.' };
  return null;
}

function failure(error: unknown): ActionResult {
  return { ok: false, message: error instanceof ApiError ? error.message : 'Ocurrió un error inesperado' };
}

function refresh() {
  revalidatePath('/', 'layout');
}

export async function saveProductAction(input: ProductInput, id?: number): Promise<ActionResult> {
  const denied = await ensureAdmin();
  if (denied) return denied;

  const payload = {
    nombre: input.nombre.trim(),
    precio: Number(input.precio),
    descripcion: input.descripcion.trim() || null,
    CategoryId: input.CategoryId ? Number(input.CategoryId) : null,
    ImageUrl: input.ImageUrl.trim() || null,
  };

  try {
    await apiFetch<Product>(id ? `/products/${id}` : '/products', {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(payload),
    });
    refresh();
    return { ok: true, message: id ? 'Producto actualizado correctamente' : 'Producto creado correctamente' };
  } catch (error) {
    return failure(error);
  }
}

export async function deleteProductAction(id: number): Promise<ActionResult> {
  const denied = await ensureAdmin();
  if (denied) return denied;

  try {
    await apiFetch<null>(`/products/${id}`, { method: 'DELETE' });
    refresh();
    return { ok: true, message: 'Producto eliminado correctamente' };
  } catch (error) {
    return failure(error);
  }
}

export async function createCategoryAction(nombre: string): Promise<ActionResult> {
  const denied = await ensureAdmin();
  if (denied) return denied;

  try {
    await apiFetch<Category>('/categories', {
      method: 'POST',
      body: JSON.stringify({ nombre: nombre.trim() }),
    });
    refresh();
    return { ok: true, message: 'Categoría creada correctamente' };
  } catch (error) {
    return failure(error);
  }
}
