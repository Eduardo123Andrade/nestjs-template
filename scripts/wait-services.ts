/* eslint-disable */

import { exec } from 'node:child_process'

const handleReturn = (error: any, stdout: any) => {
  if (stdout.search('accepting connections') === -1) {
    process.stdout.write('.')
    checkPostgres()
    return
  }
  console.log('\n🟢 Postgres está pronto e aceitando conexões\n')
}

const checkPostgres = () => {
  const command = `docker exec ${process.env.DOCKER_DATABASE_SERVICE_NAME} pg_isready --host localhost`
  exec(command, handleReturn)
}

const start = () => {
  exec('docker compose -f docker-compose.yml up -d', (error, stdout) => {
    if (error) {
      console.error(`Erro ao iniciar os containers: ${error.message}`)
      return
    }
    console.log(stdout)
    process.stdout.write('\n\nContainers iniciados com sucesso.')
    process.stdout.write('\n\n🔴 Aguardando Postgres aceitar \n')
    checkPostgres()
  })
}

process.stdout.write('\n\nIniciando container')

start()
