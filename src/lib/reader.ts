import { createReader } from '@keystatic/core/reader'
import config from '../../keystatic.config'

// Singleton del reader — se reutiliza en todas las Server Components
const reader = createReader(process.cwd(), config)
export default reader
