import { ref } from 'vue'
import type { Article } from '../../domain/entities/Article'

export const selectedArticle = ref<Article | null>(null)