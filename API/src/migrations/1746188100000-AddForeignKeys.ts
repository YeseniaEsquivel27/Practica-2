import { MigrationInterface, QueryRunner } from "typeorm";

export class AddForeignKeys1746188100000 implements MigrationInterface {
  name = "AddForeignKeys1746188100000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `tbEquiposCliente` ADD INDEX `IDX_tbEquiposCliente_clienteId` (`clienteId`)",
    );
    await queryRunner.query(
      "ALTER TABLE `tbOrdenesServicio` ADD INDEX `IDX_tbOrdenesServicio_clienteId` (`clienteId`)",
    );
    await queryRunner.query(
      "ALTER TABLE `tbOrdenesServicio` ADD INDEX `IDX_tbOrdenesServicio_equipoClienteId` (`equipoClienteId`)",
    );
    await queryRunner.query(
      "ALTER TABLE `tbOrdenesServicio` ADD INDEX `IDX_tbOrdenesServicio_tecnicoId` (`tecnicoId`)",
    );
    await queryRunner.query(
      "ALTER TABLE `tbOrdenesServicio` ADD INDEX `IDX_tbOrdenesServicio_creadoPor` (`creadoPor`)",
    );

    await queryRunner.query(`
      ALTER TABLE \`tbEquiposCliente\`
      ADD CONSTRAINT \`FK_tbEquiposCliente_clienteId\`
      FOREIGN KEY (\`clienteId\`) REFERENCES \`tbClientes\`(\`id\`)
      ON DELETE RESTRICT ON UPDATE CASCADE
    `);

    await queryRunner.query(`
      ALTER TABLE \`tbOrdenesServicio\`
      ADD CONSTRAINT \`FK_tbOrdenesServicio_clienteId\`
      FOREIGN KEY (\`clienteId\`) REFERENCES \`tbClientes\`(\`id\`)
      ON DELETE RESTRICT ON UPDATE CASCADE
    `);

    await queryRunner.query(`
      ALTER TABLE \`tbOrdenesServicio\`
      ADD CONSTRAINT \`FK_tbOrdenesServicio_equipoClienteId\`
      FOREIGN KEY (\`equipoClienteId\`) REFERENCES \`tbEquiposCliente\`(\`id\`)
      ON DELETE RESTRICT ON UPDATE CASCADE
    `);

    await queryRunner.query(`
      ALTER TABLE \`tbOrdenesServicio\`
      ADD CONSTRAINT \`FK_tbOrdenesServicio_tecnicoId\`
      FOREIGN KEY (\`tecnicoId\`) REFERENCES \`tbUsuarios\`(\`id\`)
      ON DELETE RESTRICT ON UPDATE CASCADE
    `);

    await queryRunner.query(`
      ALTER TABLE \`tbOrdenesServicio\`
      ADD CONSTRAINT \`FK_tbOrdenesServicio_creadoPor\`
      FOREIGN KEY (\`creadoPor\`) REFERENCES \`tbUsuarios\`(\`id\`)
      ON DELETE RESTRICT ON UPDATE CASCADE
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      "ALTER TABLE `tbOrdenesServicio` DROP FOREIGN KEY `FK_tbOrdenesServicio_creadoPor`",
    );
    await queryRunner.query(
      "ALTER TABLE `tbOrdenesServicio` DROP FOREIGN KEY `FK_tbOrdenesServicio_tecnicoId`",
    );
    await queryRunner.query(
      "ALTER TABLE `tbOrdenesServicio` DROP FOREIGN KEY `FK_tbOrdenesServicio_equipoClienteId`",
    );
    await queryRunner.query(
      "ALTER TABLE `tbOrdenesServicio` DROP FOREIGN KEY `FK_tbOrdenesServicio_clienteId`",
    );
    await queryRunner.query(
      "ALTER TABLE `tbEquiposCliente` DROP FOREIGN KEY `FK_tbEquiposCliente_clienteId`",
    );

    await queryRunner.query("ALTER TABLE `tbOrdenesServicio` DROP INDEX `IDX_tbOrdenesServicio_creadoPor`");
    await queryRunner.query("ALTER TABLE `tbOrdenesServicio` DROP INDEX `IDX_tbOrdenesServicio_tecnicoId`");
    await queryRunner.query(
      "ALTER TABLE `tbOrdenesServicio` DROP INDEX `IDX_tbOrdenesServicio_equipoClienteId`",
    );
    await queryRunner.query("ALTER TABLE `tbOrdenesServicio` DROP INDEX `IDX_tbOrdenesServicio_clienteId`");
    await queryRunner.query("ALTER TABLE `tbEquiposCliente` DROP INDEX `IDX_tbEquiposCliente_clienteId`");
  }
}
