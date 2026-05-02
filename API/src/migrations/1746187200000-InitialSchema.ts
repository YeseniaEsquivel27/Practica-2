import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1746187200000 implements MigrationInterface {
  name = "InitialSchema1746187200000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE \`tbUsuarios\` (
        \`id\` int NOT NULL AUTO_INCREMENT,
        \`username\` varchar(100) NOT NULL,
        \`password\` varchar(100) NOT NULL,
        \`role\` enum('admin', 'tecnico') NOT NULL DEFAULT 'tecnico',
        \`activo\` tinyint NOT NULL DEFAULT 1,
        UNIQUE INDEX \`IDX_tbUsuarios_username\` (\`username\`),
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB
    `);

    await queryRunner.query(`
      CREATE TABLE \`tbClientes\` (
        \`id\` int NOT NULL AUTO_INCREMENT,
        \`identificacion\` varchar(50) NOT NULL,
        \`nombre\` varchar(150) NOT NULL,
        \`telefono\` varchar(30) NOT NULL,
        \`email\` varchar(100) NOT NULL,
        \`direccion\` varchar(255) NOT NULL,
        \`activo\` tinyint NOT NULL DEFAULT 1,
        UNIQUE INDEX \`IDX_tbClientes_identificacion\` (\`identificacion\`),
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB
    `);

    await queryRunner.query(`
      CREATE TABLE \`tbEquiposCliente\` (
        \`id\` int NOT NULL AUTO_INCREMENT,
        \`clienteId\` int NOT NULL,
        \`tipoEquipo\` varchar(100) NOT NULL,
        \`marca\` varchar(100) NOT NULL,
        \`modelo\` varchar(100) NOT NULL,
        \`serie\` varchar(100) NOT NULL,
        \`descripcionFalla\` varchar(500) NULL DEFAULT NULL,
        \`fechaIngreso\` date NOT NULL,
        \`activo\` tinyint NOT NULL DEFAULT 1,
        \`estadoEquipo\` enum('recibido', 'diagnostico', 'reparacion', 'entregado') NOT NULL DEFAULT 'recibido',
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB
    `);

    await queryRunner.query(`
      CREATE TABLE \`tbOrdenesServicio\` (
        \`id\` int NOT NULL AUTO_INCREMENT,
        \`numeroOrden\` varchar(50) NOT NULL,
        \`clienteId\` int NOT NULL,
        \`equipoClienteId\` int NOT NULL,
        \`tecnicoId\` int NOT NULL,
        \`creadoPor\` int NOT NULL,
        \`activo\` tinyint NOT NULL DEFAULT 1,
        \`estadoOrden\` enum('pendiente', 'proceso', 'finalizado') NOT NULL DEFAULT 'pendiente',
        \`prioridad\` enum('baja', 'media', 'alta') NOT NULL DEFAULT 'media',
        \`diagnostico\` text NULL,
        \`solucion\` text NULL,
        \`costoManoObra\` decimal(10,2) NOT NULL DEFAULT 0.00,
        \`costoRepuestos\` decimal(10,2) NOT NULL DEFAULT 0.00,
        \`total\` decimal(10,2) NOT NULL DEFAULT 0.00,
        \`fechaCreacion\` datetime NOT NULL,
        \`fechaAsignacion\` datetime NULL DEFAULT NULL,
        \`fechaFinalizacion\` datetime NULL DEFAULT NULL,
        UNIQUE INDEX \`IDX_tbOrdenesServicio_numeroOrden\` (\`numeroOrden\`),
        PRIMARY KEY (\`id\`)
      ) ENGINE=InnoDB
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query("DROP TABLE `tbOrdenesServicio`");
    await queryRunner.query("DROP TABLE `tbEquiposCliente`");
    await queryRunner.query("DROP TABLE `tbClientes`");
    await queryRunner.query("DROP TABLE `tbUsuarios`");
  }
}
