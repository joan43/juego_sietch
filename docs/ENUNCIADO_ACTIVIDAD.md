Arrakis atraviesa un período de inestabilidad política. Las Grandes Casas disputan el control

de la especia, las fuerzas imperiales intervienen sobre los territorios y las comunidades

Fremen enfrentan una creciente presión sobre sus recursos y su autonomía.



Un sietch Fremen debe tomar decisiones para garantizar su supervivencia, mantener la

cohesión de su población y establecer relaciones con otras fuerzas del planeta. 



El consejo deberá administrar los recursos, resolver conflictos, negociar alianzas y organizar misiones.

Cada decisión tendrá consecuencias sobre el desarrollo de la comunidad.

Se deberá desarrollar una aplicación web que permita gestionar el sietch y simular diez

turnos de actividad política y social. Las reglas y alternativas de decisión detalladas a

continuación deberán implementarse obligatoriamente.





**1. Estado inicial de la comunidad**



Al comenzar la simulación, el sietch tendrá los siguientes valores:

Recurso /

indicador



Valor inicial

Población 120

Agua 100

Alimentos 80

Especia 30

Influencia política 40

Estabilidad 70



Los recursos y los indicadores deberán mantenerse dentro de los siguientes rangos:

● Agua, alimentos y especia: valores iguales o superiores a 0.

● Influencia política y estabilidad: entre 0 y 100.

● Población: valor igual o superior a 0.

Al comienzo de cada turno, el sietch deberá consumir 5 unidades de agua y 4 de alimentos.

Si no dispone de la cantidad necesaria, consumirá lo disponible y su estabilidad disminuirá

10 puntos por cada recurso que no haya podido cubrir completamente. La población no se

modificará automáticamente por el déficit.

La simulación tendrá una duración máxima de 10 turnos. Cada turno deberá procesar un

acontecimiento político o social que requiera una decisión del consejo.





**—-----------------------------------------------------------------------------------------------------------------------**



**2. Acontecimientos y decisiones**



Los acontecimientos deberán aparecer en el siguiente orden, uno por turno. Cada uno

tendrá dos alternativas. La alternativa elegida aplicará exclusivamente las consecuencias

indicadas.





**Turno 1 — Refugiados del desierto**

Un grupo de 20 Fremen solicita ingresar al sietch.

● A. Aceptar a los refugiados: población +20, alimentos −15, agua −10, estabilidad

+5.

● B. Rechazar el ingreso: influencia política −5, estabilidad −10, especia +5.





**Turno 2 — Oferta de la Casa Harkonnen**

Un representante ofrece recursos a cambio de información sobre rutas utilizadas por los

Fremen.

● A. Aceptar el acuerdo: especia +20, influencia política +10, estabilidad −15 y

relación con los Harkonnen +20.

● B. Rechazar la oferta: influencia política +5, estabilidad +5 y relación con los

Harkonnen −10.





**Turno 3 — Disputa por el agua**

Dos familias del sietch reclaman una mayor participación en las reservas de agua.

● A. Distribuir las reservas equitativamente: agua −10, estabilidad +15.

● B. Priorizar a los trabajadores de extracción: agua −5, especia +10, estabilidad

−10.





**Turno 4 — Solicitud de una comunidad aliada**

Un sietch vecino solicita ayuda para abastecer a sus habitantes.

● A. Enviar suministros: agua −15, alimentos −10, influencia política +15 y relación

con los Fremen +15.

● B. Negarse a colaborar: alimentos +5, influencia política −10 y relación con los

Fremen −15.





**Turno 5 — Patrulla imperial**

Una patrulla imperial comienza a investigar los movimientos de la comunidad.

● A. Ocultar las rutas y refugios: agua −10, estabilidad +10, relación con el Imperio

−15.

● B. Sobornar a la patrulla: especia −15, influencia política +10, relación con el

Imperio +10.













**Turno 6 — Disputa por el liderazgo**

Un grupo cuestiona las decisiones del consejo y propone reemplazar a sus integrantes.



● A. Convocar una asamblea y negociar: alimentos −10, estabilidad +15, influencia

política −5.

● B. Imponer la autoridad del consejo: estabilidad −20, influencia política +10,

relación con los Fremen −10.







**Turno 7 — Acceso a un depósito de especia**

Se descubre un depósito que podría mejorar la situación económica del sietch, pero su

explotación representa un riesgo.

● A. Organizar la extracción: alimentos −10, especia +25, estabilidad −10.

● B. Abandonar la zona: agua +5, estabilidad +10.







**Turno 8 — Propuesta de alianza**

Una comunidad Fremen ofrece establecer una alianza permanente.

● A. Aceptar la alianza: especia −5, influencia política +15, estabilidad +10 y relación

con los Fremen +20.

● B. Mantener la independencia: influencia política +5, estabilidad +5 y relación con

los Fremen −10.







**Turno 9 — Intervención de la Casa Atreides**

Un emisario Atreides ofrece apoyo a cambio de colaboración política.

● A. Aceptar el acuerdo: alimentos +15, influencia política +20, estabilidad +5 y

relación con los Atreides +20.

● B. Rechazar el acuerdo: estabilidad +10, influencia política −5 y relación con los

Atreides −10.







**Turno 10 — El futuro del sietch**

El consejo debe decidir cómo afrontar el futuro de la comunidad.

● A. Fortalecer la autonomía Fremen: agua −15, alimentos −10, influencia política

+15, estabilidad +20 y relación con los Fremen +10.

● B. Buscar protección de una Gran Casa: especia −10, influencia política +20,

estabilidad −10 y relación con los Atreides +10.

Las relaciones con cada actor deberán comenzar en 0 y mantenerse entre −100 y 100. Los

actores serán: Harkonnen, Atreides, Imperio y comunidades Fremen. Las relaciones podrán

modificarse mediante acontecimientos y misiones, y deberán afectar la disponibilidad de

determinadas acciones.

Si el sietch no dispone de los recursos necesarios para ejecutar una alternativa, esta no

podrá seleccionarse. El acontecimiento deberá permanecer pendiente hasta que se pueda

ejecutar una alternativa válida. Si ninguna alternativa puede ejecutarse, el turno finalizará

sin aplicar sus consecuencias.









3\. Relaciones políticas

La comunidad mantendrá relaciones independientes con cuatro actores:



Actor



Relación

inicial



Casa Harkonnen 0



Casa Atreides 0



Imperio 0



Comunidades

Fremen



0



Cada relación tendrá un valor de −100 a 100. Los valores fuera del rango deberán ajustarse

al límite correspondiente.

Las relaciones tendrán las siguientes consecuencias:

● Con una relación inferior a −30, el actor será considerado hostil.

● Con una relación superior a 30, el actor será considerado aliado.

● Los actores aliados habilitarán misiones de negociación.

● Los actores hostiles incrementarán el riesgo de las misiones de exploración.

La interfaz deberá mostrar los actores ordenados de menor a mayor relación con la

comunidad, indicando su condición actual: hostil, neutral o aliado.

4\. Misiones

Durante cada turno, luego de resolver el acontecimiento correspondiente, el consejo podrá

ejecutar una misión. No será obligatorio realizarla. Sólo se podrá ejecutar una misión por

turno.

Todas las misiones tendrán un costo de recursos, un objetivo y un resultado. El sistema

deberá contemplar las siguientes:

Exploración

● Costo: 5 de agua.

● Resultado exitoso: especia +10, influencia política +5.



● Resultado fallido: estabilidad −10.

Abastecimiento

● Costo: 5 de especia.

● Resultado exitoso: agua +15, alimentos +15.

● Resultado fallido: influencia política −5.

Negociación

● Costo: 5 de especia.

● Requiere una relación de al menos 30 con el actor seleccionado.

● Resultado exitoso: relación con el actor +15, influencia política +10.

● Resultado fallido: relación con el actor −10.

El éxito de una misión se determinará a partir de la estabilidad de la comunidad, las

relaciones políticas y el tipo de misión. Se deberán implementar tres formas diferentes de

abordar una misión, seleccionables por el usuario antes de ejecutarla:

● Precavida: reduce el riesgo de fracaso, pero disminuye los beneficios obtenidos.

● Equilibrada: utiliza los valores de éxito y fracaso establecidos para cada misión, sin

modificarlos.

● Audaz: aumenta los beneficios de una misión exitosa, pero también las

consecuencias de un fracaso.

Las probabilidades y modificaciones deberán ser deterministas, calculadas a partir de los

indicadores de la comunidad y las condiciones definidas. No se utilizarán resultados

aleatorios.

4.1. Reglas de resolución de misiones

La resolución de las misiones deberá ser determinista. No se permitirá utilizar números

aleatorios ni depender de factores externos para determinar sus resultados.

Cada misión tendrá un nivel de dificultad fijo:



Misión Dificultad



Exploración 50



Abastecimient

o



30



Negociación 40



Antes de ejecutar una misión, el sistema deberá calcular su capacidad de resolución según

las condiciones actuales de la comunidad.

Para ello, se utilizarán los siguientes valores:

● Estabilidad: valor actual de estabilidad del sietch.

● Relación: relación actual con el actor involucrado. Para exploración y

abastecimiento se utilizará la relación con el Imperio y los Harkonnen,

respectivamente. Para negociación se utilizará la relación con el actor seleccionado.

● Dificultad: valor establecido para cada tipo de misión.

El cálculo de capacidad será:

Capacidad = (Estabilidad × 0,5) + (Relación × 0,3) + 20

El resultado se comparará con la dificultad de la misión para determinar si esta tiene éxito o

fracasa.



Estrategia



Modificador de

capacidad



Modificador de dificultad



Precavida +10 +10



Equilibrada 0 0



Audaz −10 −10



Para determinar el resultado se utilizará la siguiente fórmula:

Resultado = Capacidad + Modificador de capacidad − (Dificultad + Modificador de

dificultad)

La misión será exitosa cuando el resultado sea mayor o igual a 0. En caso contrario,

fracasará.

4.2. Modificación de las recompensas y penalizaciones

La estrategia seleccionada también modificará las consecuencias de la misión.



Estrategia Recompensa por éxito Penalización por fracaso



Precavida 75 % de la recompensa original 50 % de la penalización original



Equilibrada



100 % de la recompensa

original



100 % de la penalización original



Audaz



150 % de la recompensa

original



150 % de la penalización original



Los valores resultantes se deberán redondear al entero más cercano. Los costos de

ejecución de las misiones no se modificarán según la estrategia.

Para los porcentajes de recompensas y penalizaciones, se deberá aplicar el redondeo

convencional: las fracciones iguales o superiores a 0,5 se redondearán hacia arriba.

4.3. Condiciones particulares de cada misión

Las siguientes condiciones deberán aplicarse además de las reglas generales:



Misión Condición adicional para el éxito



Exploración La relación con el Imperio no podrá ser inferior a −50.



Abastecimient

o



La relación con los Harkonnen no podrá ser inferior a −50.



Negociación



La relación con el actor seleccionado deberá ser igual o superior a 30 al

iniciar la misión.



Si no se cumple una condición adicional, la misión no podrá iniciarse.

4.4. Resultados de las misiones

Los resultados originales de cada misión serán los siguientes:

Misión Éxito Fracaso



Exploración Especia +10, influencia +5 Estabilidad −10



Abastecimient

o



Agua +15, alimentos +15 Influencia −5



Negociación Relación con el actor +15, influencia +10



Relación con el actor

−10



Las estrategias modificarán estos resultados según los porcentajes establecidos en la

sección 4.2.

Por ejemplo, si una misión de exploración resulta exitosa utilizando la estrategia Audaz, la

recompensa será de 15 unidades de especia y 8 puntos de influencia política (redondeando

7,5 hacia arriba).





4.5. Restricciones de ejecución

● Una misión no podrá ejecutarse si la comunidad no dispone de los recursos

necesarios para cubrir su costo.

● El costo deberá descontarse antes de calcular y aplicar el resultado.

● Una misión no podrá ejecutarse más de una vez por turno.

● El resultado deberá calcularse utilizando los valores de la comunidad existentes al

momento de iniciar la misión.

● Las recompensas y penalizaciones deberán aplicarse inmediatamente después de

determinar el resultado.

● Ningún recurso podrá quedar por debajo de 0 ni ningún indicador podrá superar sus

límites establecidos.

● Una misión fallida también contará como misión realizada.

● El historial deberá registrar el tipo de misión, el actor involucrado cuando

corresponda, la estrategia seleccionada, la capacidad calculada, la dificultad, el

resultado y las modificaciones producidas.



5\. Evolución de la comunidad

La estabilidad determinará la situación social del sietch:

● Estabilidad entre 70 y 100: comunidad cohesionada.

● Estabilidad entre 40 y 69: comunidad tensionada.

● Estabilidad entre 1 y 39: comunidad en crisis.

● Estabilidad igual a 0: rebelión; la simulación finaliza inmediatamente.

La condición social deberá modificar el comportamiento de la comunidad. Una comunidad

cohesionada tendrá mejores condiciones para negociar y realizar misiones. Una comunidad

tensionada tendrá dificultades para sostener acuerdos. Una comunidad en crisis tendrá

restricciones para ejecutar misiones y estará expuesta a consecuencias más severas.

Los cambios en la estabilidad deberán actualizar automáticamente la condición social, sin

que el usuario tenga que seleccionarla manualmente.

6\. Finalización de la simulación



La simulación finalizará al completar el décimo turno o cuando la estabilidad llegue a 0.

Al finalizar, se deberá mostrar un informe que incluya:

● Cantidad de turnos completados.

● Estado final de los recursos.

● Población.

● Influencia política.

● Estabilidad.

● Relaciones con los cuatro actores.

● Cantidad de misiones realizadas y exitosas.

● Historial de acontecimientos y decisiones.

El resultado final se determinará mediante las siguientes condiciones:

● Autonomía consolidada: estabilidad igual o superior a 70, influencia política igual o

superior a 60 y relación con los Fremen superior a 30.

● Comunidad próspera: estabilidad igual o superior a 60, alimentos y agua

superiores a 20 y población superior a 100.

● Sietch bajo influencia externa: relación superior a 50 con Harkonnen, Atreides o

Imperio.

● Comunidad debilitada: no cumple ninguna de las condiciones anteriores.

Si se cumple más de una condición, se deberán mostrar todos los resultados alcanzados.

La rebelión será un desenlace independiente y prioritario.

7\. Requisitos técnicos

La aplicación deberá cumplir con los siguientes requisitos de implementación:

● Utilizar JavaScript y organizar el código en módulos.

● Implementar programación orientada a objetos mediante clases, constructores,

encapsulamiento, herencia, polimorfismo, extends y super.

● Definir tipos propios utilizando JSDoc, incluyendo entidades, parámetros, retornos de

funciones y estructuras de datos.

● Utilizar funciones flecha y funciones anónimas.

● Implementar funciones puras para cálculos y transformaciones, evitando modificar

los datos originales.

● Utilizar composición de funciones y funciones de orden superior.

● Implementar funciones que reciban otras funciones como parámetros y funciones

que devuelvan funciones.

● Utilizar map, filter, reduce, find, some, every y sort en operaciones

relacionadas con el funcionamiento del sistema.

● Separar la lógica de negocio de la interfaz gráfica.

● Implementar los mecanismos necesarios para que los comportamientos de la

comunidad, los personajes y las misiones puedan cambiar según las condiciones del

sistema, intercambiar formas de resolver determinadas operaciones y compartir

procedimientos que admitan variantes.



Los contenidos de la materia deberán estar aplicados a funcionalidades reales. No será

suficiente incorporarlos de manera aislada para cumplir con los requisitos.

8\. Interfaz

La aplicación deberá contar con una interfaz web que permita:

● Visualizar los recursos, población, estabilidad e influencia política del sietch.

● Consultar las relaciones con los distintos actores.

● Visualizar el acontecimiento del turno y sus alternativas.

● Seleccionar y ejecutar una decisión.

● Consultar, seleccionar y ejecutar misiones.

● Visualizar el historial de acontecimientos, decisiones y misiones.

● Consultar el resultado de la simulación y el informe final.

La interfaz deberá actualizarse después de cada operación, reflejando los cambios

producidos en la comunidad.

9\. Entrega y evaluación

El trabajo se realizará en grupos de tres integrantes y deberá entregarse:

● Código fuente completo y organizado.

● Aplicación funcional.

● Diagrama UML de clases.

● README con instrucciones de instalación y ejecución.

● Documentación breve de las decisiones de diseño adoptadas.

● Ejemplos de ejecución que permitan demostrar las funcionalidades principales.

Se evaluará el cumplimiento de las reglas de negocio, el funcionamiento de la aplicación, la

correcta aplicación de los contenidos de la materia, la calidad y organización del código, las

decisiones de diseño y la participación de los integrantes.

Cada integrante deberá poder explicar la implementación y justificar las decisiones tomadas

durante el desarrollo.

El objetivo es sostener una comunidad en un planeta donde los recursos son

escasos, las alianzas tienen un precio y las decisiones políticas pueden determinar la

supervivencia de todo un pueblo.