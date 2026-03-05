create table Usuarios(
	Id int primary key identity(1,1),
	Usuario varchar(100)  not null unique,
	Contrasena varchar(100) not null,
	Nombre varchar(100) not null,
	Apellido varchar(100) not null,
	Email varchar(100) not null unique,
	Telefono varchar(100) not null,
	FechaCreacion datetime not null default getdate()
);

Create table Tarea(
	Id int primary key identity(1,1),
	Titulo varchar(100) not null,
	Descripcion varchar(100) not null,
	Estado varchar(100),
	FechaCreacion datetime not null default getdate(),
	UsuarioId int not null
	Constraint fk_UsuarioId Foreign key (UsuarioId) references Usuarios(Id) on delete cascade
);

Create or alter Procedure SP_Registrar_Usuario
	@Usuario varchar(100),
	@Contrasena varchar(100),
	@Nombre varchar(100),
	@Apellido varchar(100),
	@Email varchar(100),
	@Telefono varchar(100)
As
Begin
	set nocount on;
	if exists (select 1  from Usuarios where Usuario = @Usuario or Email = @Email)
	begin
		select 1 as resultado
		return
	end
	insert into Usuarios(Usuario,Contrasena, Nombre, Apellido, Email, Telefono)
	values (@Usuario, @Contrasena, @Nombre, @Apellido, @Email,@Telefono)
	select 0 as resultado
end
go
exec SP_Registrar_Usuario 'Arpion1','1234','Andres','Pozo','andresdanielpozo1@hotmail.com','0980157597'
create or alter procedure sp_traer_usuarios
as
begin	
select top 5 * from Usuarios with(nolock) order by id desc
end
go
exec sp_traer_usuarios
Create or Alter Procedure SP_Login_Usuario
	@Usuario varchar(100),
	@Contrasena varchar(100)
as
begin
	if not exists (select * from Usuarios where Usuario = @Usuario and Contrasena =@Contrasena)
	begin
		select 1 as resultado
	end
	select * from Usuarios where Usuario = @Usuario and Contrasena =@Contrasena
end 
go
exec SP_Login_Usuario 'Arpion','1234'

create procedure SP_Asignar_Tarea
	@Titulo varchar(100),
	@Descripcion varchar(100),
	@Estado varchar(100),
	@UsuarioId int
as
begin
	if not exists (select 1 from Usuarios where Id = @UsuarioId)
	begin
		select 1 as Resultado
		return
	end
	insert into Tarea(Titulo,Descripcion,Estado,UsuarioId)
	values(@Titulo, @Descripcion, @Estado, @UsuarioId)
	select 0 as Resultado
	return
end
go

exec SP_Asignar_Tarea 'Jugar','6horaspa jugar','Pendiente',3
select * from Tarea