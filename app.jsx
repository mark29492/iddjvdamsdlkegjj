import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Edit3, Camera } from 'lucide-react'
import QRCode from 'qrcode'
import './App.css'
import defaultUserImage from './assets/default-user.png'
import uspLogo from './assets/usp-logo.png'

function App() {
  const [isEditing, setIsEditing] = useState(false)
  const [userData, setUserData] = useState({
    name: 'Giovanna Machado',
    id: '14671371',
    faculty: 'Faculdade de Direito',
    image: defaultUserImage,
    expirationDate: '13/06/2025',
    expirationTime: '20:59'
  })
  const [qrCodeUrl, setQrCodeUrl] = useState('')
  const fileInputRef = useRef(null)

  const handleEdit = () => {
    setIsEditing(!isEditing)
  }

  const handleInputChange = (field, value) => {
    setUserData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleImageChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUserData(prev => ({
          ...prev,
          image: e.target.result
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const triggerImageUpload = () => {
    fileInputRef.current?.click()
  }

  // Gerar QR Code baseado nos dados do usuário
  useEffect(() => {
    const generateQRCode = async () => {
      try {
        const qrData = `USP-${userData.id}-${userData.name}-${userData.faculty}-${userData.expirationDate}-${userData.expirationTime}`
        const url = await QRCode.toDataURL(qrData, {
          width: 200,
          margin: 1,
          color: {
            dark: '#000000',
            light: '#FFFFFF'
          }
        })
        setQrCodeUrl(url)
      } catch (error) {
        console.error('Erro ao gerar QR Code:', error)
      }
    }

    generateQRCode()
  }, [userData])

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-300 to-orange-400 flex flex-col">
      {/* Header Icons */}
      <div className="flex justify-end items-center px-6 py-2">
        {isEditing ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleEdit}
            className="text-black hover:bg-black/10 p-2"
          >
            ✓
          </Button>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleEdit}
            className="text-black hover:bg-black/10 p-2"
          >
            <Edit3 className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pb-4">
        <div className="max-w-sm mx-auto text-center">
          {/* USP Logo */}
          <div className="mb-4">
            <img 
              src={uspLogo} 
              alt="USP Logo" 
              className="h-40 w-auto mx-auto mb-1"
            />
            <div className="text-black text-base font-bold">ALUNO</div>
          </div>

          {/* User Photo */}
          <div className="flex justify-center mb-4 relative">
            <div className="relative">
              <img
                src={userData.image}
                alt="Foto do usuário"
                className="w-32 h-40 rounded-xl object-cover border-2 border-gray-300"
              />
              {isEditing && (
                <Button
                  size="sm"
                  onClick={triggerImageUpload}
                  className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0 bg-orange-600 hover:bg-orange-700"
                >
                  <Camera className="w-4 h-4" />
                </Button>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          {/* User Info */}
          <div className="mb-6 space-y-1">
            {isEditing ? (
              <>
                <Input
                  value={userData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="text-center font-semibold text-lg bg-white/90 border-gray-300"
                  placeholder="Nome do usuário"
                />
                <Input
                  value={userData.id}
                  onChange={(e) => handleInputChange('id', e.target.value)}
                  className="text-center text-lg bg-white/90 border-gray-300"
                  placeholder="Número de identificação"
                />
                <Input
                  value={userData.faculty}
                  onChange={(e) => handleInputChange('faculty', e.target.value)}
                  className="text-center text-lg bg-white/90 border-gray-300"
                  placeholder="Faculdade"
                />
              </>
            ) : (
              <>
                <div className="font-semibold text-black text-xl">{userData.name}</div>
                <div className="text-black text-lg">{userData.id}</div>
                <div className="text-black text-lg">{userData.faculty}</div>
              </>
            )}
          </div>

          {/* QR Code */}
          <div className="flex justify-center mb-4">
            <div className="bg-white p-4 rounded-xl shadow-lg">
              {qrCodeUrl ? (
                <img 
                  src={qrCodeUrl} 
                  alt="QR Code" 
                  className="w-48 h-48"
                />
              ) : (
                <div className="w-48 h-48 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">Carregando...</span>
                </div>
              )}
            </div>
          </div>

          {/* Footer - com data e hora editáveis */}
          <div className="text-center">
            {isEditing ? (
              <div className="space-y-1">
                <div className="text-black text-sm mb-1">Data e hora de expiração:</div>
                <div className="flex gap-2 justify-center">
                  <Input
                    value={userData.expirationDate}
                    onChange={(e) => handleInputChange('expirationDate', e.target.value)}
                    className="text-center text-sm bg-white/90 border-gray-300 w-28"
                    placeholder="DD/MM/AAAA"
                  />
                  <Input
                    value={userData.expirationTime}
                    onChange={(e) => handleInputChange('expirationTime', e.target.value)}
                    className="text-center text-sm bg-white/90 border-gray-300 w-20"
                    placeholder="HH:MM"
                  />
                </div>
              </div>
            ) : (
              <div className="text-black text-sm">
                Expira em {userData.expirationDate} {userData.expirationTime}
              </div>
            )}
          </div>

          {/* Save Button */}
          {isEditing && (
            <div className="mt-4 text-center">
              <Button
                onClick={handleEdit}
                className="bg-white text-orange-500 hover:bg-gray-100 px-6"
              >
                Salvar Alterações
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
