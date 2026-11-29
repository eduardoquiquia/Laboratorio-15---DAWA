export interface Category {
  id: number;
  nombre: string;
  descripcion?: string | null;
}

export interface Product {
  id: number;
  nombre: string;
  // MySQL DECIMAL llega como string desde Sequelize.
  precio: number | string;
  descripcion?: string | null;
  CategoryId?: number | null;
  ImageUrl?: string | null;
  Category?: Pick<Category, 'id' | 'nombre'> | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
