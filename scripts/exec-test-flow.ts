/* eslint-disable */
import { exec } from 'node:child_process'
import { promisify } from 'node:util'

const execAsync = promisify(exec)

async function runCommand(command: string): Promise<void> {
  console.log(`\n> Executando: ${command}\n`)

  try {
    const { stdout, stderr } = await execAsync(command)
    if (stdout) console.log(stdout)
    if (stderr) console.error(stderr)
    console.log(`\n✅ Comando concluído com sucesso.\n`)
  } catch (error) {
    console.error(
      `\n❌ Erro ao executar o comando: ${error instanceof Error ? error.message : 'Erro desconhecido'}\n`
    )
    process.exit(1)
  }
}

async function main(): Promise<void> {
  try {
    await runCommand('tsx scripts/wait-services.ts')
    await runCommand('tsx scripts/run-db-migration.ts')
    await runCommand('jest --runInBand')
    await runCommand('tsx scripts/close-services.ts')

    console.log('Todos os comandos concluídos com sucesso!')
    process.exit(0)
  } catch (error) {
    console.error('Erro ao executar os comandos:', error)
    process.exit(1)
  }
}

main().catch((error) => {
  console.error('Erro fatal:', error)
  process.exit(1)
})
