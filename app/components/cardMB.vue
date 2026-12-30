<!-- TODO: Implement the card functionality and add I18n support -->
<template>
  <div
    className="flex flex-col gap-2 border border-purple-800 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition duration-300 "
  >
    <div className="bg-purple-800 p-2 text-white rounded-t-lg">
      <span className="text-md font-medium">PAQUETE AL VOLANTE DIA NORMAL</span>
      <br />
      <div className="flex items-end justify-end w-full gap-1">
        <span className="text-3xl font-medium">Bs </span>
        <span className="text-5xl font-bold">30</span>
      </div>
    </div>
    <div className="bg-white flex flex-col gap-1 p-2 rounded-b-lg">
      <span className="text-4xl font-bold text-purple-800">50MB</span>
      <span className="text-sm text-green-500">paquete al volante dia</span>
      <span className="text-sm text-gray-400"
        >AL VOLANTE DIA (YANGO, INDRIVE, GOOGLE MAPS Y WHATSAPP) + 50MB X 24 HRS
        X BS.3</span
      >
    </div>
  </div>
</template>
