# Proyecto BCP - Herramienta de Monitoreo de Procesos

Este proyecto consiste en una herramienta desarrollada en **Node.js** que permite listar los procesos activos del sistema, identificar su **PID** y visualizar cómo el procesador (**CPU**) distribuye la carga entre sus distintos núcleos.

## Características
- Listado de procesos en tiempo real con PID y porcentaje de consumo.
- Visualización de carga individual por núcleo (vCPU) utilizando la librería `os`.
- Implementado en una instancia **EC2 de AWS** con **Ubuntu 24.04**.

## Requisitos
- Node.js v20+
- Paquete `stress` para pruebas de carga en Linux.

## Instalación y Ejecución
1. Clonar el repositorio: `git clone https://github.com/dramirezdlp99/proyecto_bcp.git`
2. Instalar stress: `sudo apt install stress`
3. Ejecutar el monitor: `node monitor.js`
4. En otra terminal, estresar la CPU: `stress --cpu 2 --timeout 30s`
