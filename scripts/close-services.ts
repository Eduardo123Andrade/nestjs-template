/* eslint-disable */

import { exec } from 'node:child_process'

const start = () => {
  exec('docker compose -f docker-compose.yml down', (error, stdout) => {
    if (error) {
      console.error(`Erro ao iniciar os containers: ${error.message}`)
      return
    }
    process.stdout.write('\n\nContainers encerrados com sucesso.')
    process.exit(0)
  })
}

process.stdout.write('\n\nEncerrando containers container')

start()
