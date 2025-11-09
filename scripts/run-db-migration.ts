/* eslint-disable */
const { exec } = require('node:child_process')

const env = {
  ...process.env,
  DATABASE_URL: `postgresql://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_DATABASE}?schema=public`,
}

const runSeed = () => {
  process.stdout.write('\n\n Iniciando seeds')
  exec('yarn prisma:seed', { env }, (error, stdout) => {
    if (error) {
      console.error(`Erro ao rodar seeds: ${error.message}`)
      return process.exit(error.code || 1)
    }
    process.stdout.write('\n\nSeeds finalizadas com sucesso.')
    process.exit(0)
  })
}

const runMigrationAndSeed = () => {
  process.stdout.write('\n\n Iniciando migration\n\n')
  exec('yarn prisma:migrate:dev', { env }, (error, stdout) => {
    if (error) {
      console.error(`Erro ao rodar migration: ${error.message}`)
      return process.exit(error.code || 1)
    }
    process.stdout.write('\n\nMigration finalizada com sucesso.')
    runSeed()
  })
}

const handleReturn = (error, stdout) => {
  if (stdout.search('accepting connections') === -1) {
    process.stdout.write('.')
    checkPostgres()
    return
  }
  console.log('\n🟢 Postgres está pronto e aceitando conexões\n')
  runMigrationAndSeed()
}

const checkPostgres = () => {
  const command = `docker exec ${process.env.DOCKER_DATABASE_SERVICE_NAME} pg_isready --host localhost`
  exec(command, handleReturn)
}

const start = () => {
  process.stdout.write('\n\n iniciando prisma\n\n')
  exec('yarn prisma:generate', { env }, (error, stdout) => {
    if (error) {
      console.error(`yarn prisma:generate: ${error.message}`)
      return process.exit(error.code || 1)
    }
    process.stdout.write('\n\nPrisma iniciado com sucesso.')
    checkPostgres()
  })
}
process.stdout.write('\n\n running-db-migration.js \n\n')

start()
